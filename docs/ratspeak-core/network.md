---
sidebar_label: Network
description: Connect to internet servers, Bluetooth Peer, Local Network, and LoRa radios, manage announces and discovery, and pair a desktop on iOS in Ratspeak Core.
---

# Network

Open **Network** in Ratspeak Core to add connections, check live status, broadcast an announce, and discover servers.

## Status and quick controls

At the top of **Network**, use these controls and counters:

- **Announce** — Broadcast your active identity so connected peers can discover it.
- **Hide map** / **Show map** — Collapse or expand the map view.
- **Traffic** — Live traffic summary.
- **Active peers** — Count of currently active peers.
- **Last announce** — Time of your most recent announce.
- **Pause all** / **Resume all** — Temporarily pause or resume all enabled connections without removing them.

## Internet

Turn on **Internet** to connect to Reticulum over TCP. You can join one or more servers:

### Official servers

| Server | Address |
|---|---|
| **Ruby** | `1.ratspeak.org:4141` |
| **Emerald** | `2.ratspeak.org:4242` |
| **Diamond** | `3.ratspeak.org:4343` |

### Other internet options

- **Unofficial** — Browse and join listed community servers.
- **Add your own server** — Enter a server's address and port manually.
- **Use Backbone** (desktop only) — Connect using the Backbone interface option on desktop builds.

See [IP, LAN and I2P](../networking/ip-internet-and-i2p.md) for how TCP and Backbone connections behave.

## Bluetooth Peer

Turn on **Bluetooth Peer** to connect directly with compatible nearby devices without a Wi-Fi router or LoRa radio.

Choose how long it remains active with **Stay on for**:

- `10 min`
- `30 min` (default)
- `1 hour`
- `Always`

Platform limits:

- **Windows:** Bluetooth Peer cannot advertise yet.
- **Linux:** Bluetooth Peer requires BlueZ with GATT server and LE advertising support.

See [Bluetooth interfaces](../networking/bluetooth-interfaces.md) for details and troubleshooting.

## Local Network

Turn on **Local Network** to enable AutoInterface over your local LAN or Wi-Fi. It finds other Reticulum devices on the same local network without internet access.

Guest Wi-Fi networks and some managed routers block multicast traffic required by AutoInterface. If two devices on the same Wi-Fi cannot find each other, check router settings or join an internet server instead.

## Radio

Turn on **Radio** and choose **Set up a radio** to connect a compatible RNode over one of these transports:

- **Bluetooth**
- **USB** (not available on iPhone and iPad, which do not support general USB serial)
- **Wi-Fi** (RNode TCP bridge)

:::note[Wi-Fi RNode on desktop]
Default desktop builds omit the `rnode-tcp` feature, so choosing **Wi-Fi** reports `"RNode TCP unsupported on this build"` unless you build Ratspeak Core with `rnode-tcp`. Android and iOS builds enable it. See [Building from source](../reference/building-from-source.md).
:::

Ratspeak Core does not include UI for raw Serial, KISS, UDP, or I2P interfaces. See [LoRa and RNode](../networking/lora-and-rnode.md), [Serial and packet radio](../networking/serial-and-packet-radio.md), and [IP, LAN and I2P](../networking/ip-internet-and-i2p.md) for details.

## Discover servers

Choose **Find more → Discover servers** to browse servers announced through network discovery.

If you host discoverable interfaces yourself, Ratspeak Core keeps a fixed transport identity automatically whenever any enabled interface is discoverable. A device appears in network discovery only if it relays traffic for other devices or keeps a fixed transport identity.

## Your devices (iPhone and iPad)

On iPhone and iPad, **Network** includes a **Your devices** section listing paired **Computers**.

Choose **Add a device** to scan the QR code shown by **Hosting → Phone access → Add a phone** on your desktop Ratspeak Core. See [Hosting](./hosting.md) and [iPhone and iPad](./iphone-and-ipad.md).

## Related network settings

Advanced network controls live in [Settings](./settings.md):

- **Settings → Network:**
  - **Relay for other devices** (`Automatic`, `On`, or `Off`; default `Off`) — controls whether your device forwards network traffic for others.
  - **Discovery** — network discovery options.
  - **Private network** — isolate connections to a private network.
  - **Links → Link MTU discovery** — path MTU discovery for links.
- **Settings → Developer:** attach to another Reticulum instance (see also [Shared instances and topologies](../networking/shared-instances-and-topologies.md)).

## Next steps

- View discovered peers inside the messenger in [Network and peers](../using-ratspeak/network-and-peers.md).
- Host your own server or Offline Inbox in [Hosting](./hosting.md).
- Adjust relay and private network options in [Settings](./settings.md).
