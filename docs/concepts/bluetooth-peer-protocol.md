---
sidebar_label: Bluetooth Peer protocol
description: Wire protocol for Ratspeak Core's Bluetooth Peer interface. Covers the GATT service, advertising, framing and fragmentation, keepalives, identity, and what a compatible implementation needs.
---

# Bluetooth Peer protocol

Bluetooth Peer carries Reticulum packets directly between nearby devices over Bluetooth Low Energy (BLE) GATT, with no radio or shared network in between. This page describes the protocol on the air: the GATT service, how packets are framed, and how Ratspeak Core manages connections. With it, another implementation can exchange packets with devices running Ratspeak Core.

The implementation is the `ble_peer` module of `rns-interface` in [rsReticulum](../developers/rsreticulum.md). The app-level guide is [Bluetooth interfaces](../networking/bluetooth-interfaces.md#bluetooth-peer).

## Summary

| Property | Value |
|---|---|
| Service | `13370001-c7cb-4de2-98de-5d87fa06443d` |
| Write here (RX) | `13370002-c7cb-4de2-98de-5d87fa06443d` |
| Subscribe here (TX) | `13370003-c7cb-4de2-98de-5d87fa06443d` |
| Packets | Reticulum packets, up to 500 bytes |
| Framing | Unframed when a packet fits in one write; otherwise a 5-byte fragment header |
| Keepalive | A single `0x00` byte, which receivers ignore |
| Handshake | None |
| Identity | Learned from signed Reticulum announces, never from GATT |
| BLE pairing | Not used; Reticulum provides the encryption |

## GATT service

Each device runs a GATT server with one primary service:

| Characteristic | UUID | Properties | Use |
|---|---|---|---|
| RX | `13370002-c7cb-4de2-98de-5d87fa06443d` | Write, Write Without Response | A connected device writes frames here. |
| TX | `13370003-c7cb-4de2-98de-5d87fa06443d` | Notify | The server sends frames to each subscribed device as notifications. |

- **TX is notify-only in use.** Some platforms also mark it readable, but nothing reads it; nothing uses indications.
- **No identity characteristic.** `13370004-c7cb-4de2-98de-5d87fa06443d` is reserved and not registered. No characteristic exposes an identity, a name, or any other stable value.
- **Two pipes per connection.**
  - The connecting side (the GATT client) sends by writing to RX, and receives by subscribing to TX notifications.
  - The accepting side (the GATT server) receives those writes and sends by notifying TX.

## Advertising and discovery

- **What a device advertises:** the service UUID `13370001-c7cb-4de2-98de-5d87fa06443d`, and nothing else from Ratspeak Core. Ratspeak Core doesn't advertise a device name. A second 128-bit UUID would not fit in a 31-byte legacy advertisement.
- **What counts as a peer:** a device that advertises the service UUID. Linux and Windows builds also accept the UUID as a service-data key, because Windows sometimes reports it there instead.
- **Addresses:** the operating system picks the device's BLE address, normally a private address that rotates. Nothing in the protocol depends on a stable address.

## Connections

Either device may connect to the other; there is no rule for which side initiates. A connection that one side opened carries traffic both ways, so one connection per pair is enough. If both sides connect at once, both connections work. The receiving Reticulum transport drops the duplicate copies of each packet.

After connecting, the client:

1. discovers the service and its RX and TX characteristics;
2. subscribes to TX notifications by writing the Client Characteristic Configuration descriptor;
3. may negotiate a larger ATT MTU (Ratspeak Core's Android client asks for 517);
4. starts sending. There is no handshake or hello message.

## Frames

A frame is the value of one write to RX, or of one TX notification.

### Write capacity

The largest frame a link can carry is its *write capacity*: the negotiated ATT MTU minus 3, or 20 bytes before negotiation. Ratspeak Core reads it per link and per direction:

| Path | Capacity used |
|---|---|
| Apple, client writes | `maximumWriteValueLength(for: .withoutResponse)`, 20 to 517 bytes |
| Apple, server notifications | The subscribing device's `maximumUpdateValueLength`, 20 to 517 bytes |
| Android, client writes | Negotiated MTU minus 3; 20 until negotiation completes |
| Android, server notifications | Each subscribed device's own capacity, 20 to 514 bytes; 20 if unknown |
| Linux and Windows, client writes | Negotiated MTU minus 3, at most 182; 20 if unknown |
| Windows, server notifications | Each subscribed device's own `MaxNotificationSize`, 20 to 514 bytes; 20 if unknown |
| Linux, server notifications | The smallest capacity learned from connected devices' writes, at most 182; 182 before any device has written |

The 182-byte desktop ceiling fits an ATT MTU of 185, the smallest a phone usually negotiates.

### Unframed packets

A packet goes as a single unframed frame when both of these are true:

- it fits in one write;
- its first byte is not `0x01`, `0x02`, or `0x03`.

A Reticulum packet's first byte is its flags byte, and most packets have flags outside `0x01`–`0x03`, so most small packets go unframed. A packet whose first byte is `0x01`–`0x03` always gets a fragment header, even when it is short. Examples are a plain announce (`0x01`) and a Link request (`0x02`). The header keeps the packet from being read as a fragment.

### Fragment header

Every other packet is split into fragments. Each fragment is a 5-byte header followed by part of the packet:

```text
offset  size  field
0       1     type     0x01 START, 0x02 CONTINUE, 0x03 END
1       2     seq      fragment index, big-endian, from 0
3       2     total    number of fragments, big-endian
5       ...   payload  the next part of the packet
```

The header is valid only when:

| Type | Valid when |
|---|---|
| `0x01` START | `seq` is 0 and `total` is 2 to 64 |
| `0x02` CONTINUE | `total` is 3 to 64 and `seq` is from 1 to `total` − 2 |
| `0x03` END | `total` is 2 to 64 and `seq` is `total` − 1 |

A set always has at least two fragments, starting with START and ending with END. There is no single-fragment form: a short packet that needs a header goes as a START carrying the whole packet, followed by an END with no payload. Type `0x00` is never a fragment header.

### Sending

- **Splitting:** cut the packet into pieces of write capacity minus 5 bytes. The first piece goes in START, the last in END, and any others in CONTINUE, with `seq` counting up from 0.
- **Ordering:** send a set's fragments in order. On one link in one direction, don't start a new packet until the previous packet's fragments are all sent. Different links are independent.
- **Pacing:** Ratspeak Core waits 8 ms between fragments of one packet on Android, Linux, and Windows. On Apple platforms it sends as CoreBluetooth reports the link ready.

### Receiving

Ratspeak Core (`rsReticulum` 1.6.0; behavior since 1.5.3) keeps one packet in progress for each connected device and each direction. Frames a device writes to RX are never joined with notifications received from that same device. For each frame:

1. **Ignore** an empty frame or a frame that is the single byte `0x00`.
2. **A whole packet:** a frame with no valid header (see the table above) is one complete packet, and it ends any packet in progress. That includes any frame shorter than 5 bytes, and any frame whose first byte isn't `0x01`–`0x03`.
3. **START** always begins a new packet, dropping any packet in progress.
4. **CONTINUE or END** must continue the packet in progress: the same `total`, and the next `seq`. Anything else drops the packet in progress, and Ratspeak Core treats the frame as a whole packet, so a sender must never rely on a missing START.
5. **Completion:** the packet is complete when its END arrives in order. The payloads, joined in order, are the packet.
6. **Limits:** a packet in progress is dropped 30 seconds after its START, or once it passes 1,000 bytes (twice the interface MTU).

### Examples

These examples use a link with a write capacity of 182 bytes.

A 120-byte Reticulum data packet whose first byte is `0x00` fits in one write, so it goes unframed:

```text
00 .. (120 bytes)
```

A 167-byte announce starts with `0x01`, so it needs a header even though it fits. It goes as two frames:

```text
01 0000 0002  <167 bytes of the announce>
03 0001 0002
```

A 400-byte packet is cut into pieces of 177 bytes (182 − 5), giving three fragments:

```text
01 0000 0003  <bytes 0–176>
02 0001 0003  <bytes 177–353>
03 0002 0003  <bytes 354–399>
```

## Keepalive

A keepalive is a frame that is the single byte `0x00`. Receivers ignore it.

On Linux and Windows, Ratspeak Core's client writes a keepalive to RX after 15 seconds without a notification from that device. After three failed keepalive writes in a row, it closes the connection; a successful write or a received notification resets the count. A failed data write also closes it. Android and Apple clients rely on the platform's link supervision and send no keepalives.

## Identity

The protocol has no identity exchange. A connection carries Reticulum packets from its first write, and Reticulum's own addressing and encryption apply as on any other interface.

To show who a connection belongs to, Ratspeak Core watches its incoming packets for an announce that the device sent itself. The announce must meet all of these:

- it is a Reticulum announce with a hop count of 0 as received;
- its signature verifies;
- its destination is the announcing identity's `lxmf.delivery` destination.

Ratspeak Core then labels the connection with that LXMF address. To let the other side do the same, it sends its own announce as soon as it subscribes to a device, and repeats it at a low rate until that device's announce arrives. The label is for display only: routing never depends on it.

## How Bluetooth Peer appears in Reticulum

All Bluetooth Peer connections share one Reticulum interface:

- **Mode:** gateway, so a transport node answers path requests from its Bluetooth peers.
- **Hardware MTU:** 500 bytes, the Reticulum MTU.
- **Bitrate figure:** 250 kbit/s.
- **Announces:** repeated back out the same interface, because peers connected to one device often can't hear each other.
- **Outgoing packets:** go to every connected device, in both roles. Ratspeak Core doesn't send a packet back to the device it came from, where it can tell. Linux builds can't always match a device's two roles, so a device may get its own packet back; Reticulum then drops it as a duplicate.

## Ratspeak Core's connection policy

These are Ratspeak Core's choices, not protocol requirements:

- **Signal floor:** Android and Apple connect only to devices heard at −85 dBm or stronger; Linux and Windows have no floor. `min_rssi` sets it for a configured interface.
- **Connection cap:** up to 7 connections that Ratspeak Core opens itself, by default (`max_peers`). Connections other devices open to it are not capped.
- **Already connected:** Android and Apple don't open a connection to a device that is already connected to them.
- **Backoff:** a device is skipped for 5 minutes after 3 failed connection attempts, or after 3 connections in a row that each end within 20 seconds.
- **Scan timing:** scans run every 5 seconds while there is a device to connect to, and every 30 seconds otherwise. On a phone with Ratspeak Core in the background, they run every 60 seconds.

## Security and privacy

- **Encryption:** the BLE link is not paired or encrypted. Links and LXMF messages are end-to-end encrypted by Reticulum. Announces, packet headers, and transport metadata are visible to any device that connects, as on any other Reticulum interface. See [Cryptography & protection](cryptography-and-protection.md).
- **Who can connect:** any device in range can connect and exchange packets; Reticulum's ingress controls apply as usual.
- **No tracking surface:** the protocol has no name, no readable identity, and no other value that stays the same across BLE address changes.

## Versions and compatibility

- **Service UUID change (historical):** Legacy Ratspeak 1.1.0 moved Bluetooth Peer to the `13370001-…` service, which Ratspeak Core 1.0.0 continues to use. Legacy Ratspeak 1.0.44 and earlier used different UUIDs and can't reach newer devices over Bluetooth Peer.
- **Columba is a different protocol:** Columba and `ble-reticulum` use their own service, an identity characteristic, a 16-byte identity handshake, and a header on every packet. Ratspeak Core doesn't speak that protocol. Earlier builds also registered Columba's service, though the two apps never exchanged traffic over it; current builds don't.

## Building a compatible peer

A device works with Ratspeak Core's Bluetooth Peer when it:

- **as a server:**
  - serves service `13370001-c7cb-4de2-98de-5d87fa06443d` with a writable RX characteristic (`…0002`) and a notifying TX characteristic (`…0003`);
  - advertises the service UUID;
- **as a client:** discovers devices by the service UUID, connects, and subscribes to TX;
- **when sending:**
  - sends a packet unframed only when it fits in one write and doesn't start with `0x01`–`0x03`, and otherwise fragments it as described above;
  - keeps each set's fragments in order and never interleaves two packets on one link direction;
- **when receiving:**
  - treats a frame without a valid fragment header as a whole packet;
  - ignores empty frames and `0x00` keepalives;
- **identity:** expects no handshake, and lets Reticulum announces identify devices.
