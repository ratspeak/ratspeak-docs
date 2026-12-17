---
sidebar_position: 3
description: Use BLE RNode bridges and Bluetooth Peer in Ratspeak Core and standalone rnsd-rs, including platform requirements, permissions, and limits.
---

# Bluetooth interfaces

[Ratspeak Core](../ratspeak-core/network.md) **1.0.0** has two Bluetooth paths (Bluetooth interfaces are configured in Ratspeak Core, not in Ratspeak the messenger):

- **Bluetooth RNode** connects Ratspeak Core to a compatible LoRa radio. Bluetooth replaces the USB cable; the radio still sends over LoRa.
- **Bluetooth Peer** connects nearby devices running Ratspeak Core (or standalone `rnsd-rs`) directly, without a LoRa radio or shared Wi-Fi network.

A Bluetooth connection is a carrier interface. A Reticulum Link is an encrypted session carried over that interface; the two are not the same thing.

## BLE RNode bridge

The phone or computer acts as the BLE central and the RNode as the peripheral. Use firmware that exposes a compatible RNode BLE service. A supported Ratspeak handheld must be in **RNode** mode; Standalone is a separate messenger. Handheld 2.4.0 provides RNode images for T-Deck Plus, T-Pager and Cardputer Adv, not M9.

The bridge carries the RNode control/data stream. Radio frequency, preset and airtime settings still apply. BLE connection quality and buffering can affect performance even when the LoRa settings match a USB connection.

### Pairing an RNode

1. Put the radio into its firmware's pairing mode. Follow the board's instructions; button combinations differ.
2. In **Ratspeak Core**, open **Network** and turn on **Radio**. In **Set up a radio**, choose **Bluetooth**. Grant Bluetooth/Nearby devices permission if the OS asks, then scan.
3. Select the radio and follow the pairing prompt. On Android, the six-digit RNode PIN is entered inside Ratspeak Core. Use the PIN shown by that radio while its pairing window is open.
4. Choose **Next**, set the name, region, and preset, then choose **Connect radio**. Check the resulting connection status and radio settings.

An existing bond can be reused, but reconnects can still need pairing again if the radio or OS has lost its bond. Android supports one enabled BLE RNode at a time (see [Ratspeak Core on Android](../ratspeak-core/android.md)). Pause the current one before switching radios; **Pause**, in the radio's details or its row's menu in Network, remains available during connection/reconnection.

In Ratspeak Core on Android, a native application-scoped supervisor retains the configured connection across Activity recreation and retries when the radio returns. This does not override OS process termination or radio availability. Pause an old USB/BLE/TCP interface before moving the same radio to another connection; do not rely on automatic physical-device deduplication across transports or other applications.

When a radio is not ready, keep the exact failure text:

| Status | Next check |
|---|---|
| **PIN did not match** / **Pairing ran out of time** | Reopen pairing on the radio, choose **Retry** in the radio's details and enter its current PIN. |
| **Radio not answering** | The connection did not produce the expected radio response. Check radio power and firmware; the app retries. |
| **Radio failed to start** | The radio reported a startup failure. Check its own display/log and hardware setup. |
| **Bluetooth link too small** | The negotiated BLE size cannot carry the required RNode response. Record phone OS, radio firmware and the error; turn Bluetooth off and on, then choose **Retry**. |

Keep Ratspeak Core updated before diagnosing Android BLE setup or MTU negotiation failures. If a bond appears stale, compare the OS and radio pairing state before resetting either one. Linux access depends on BlueZ policy; membership in a group named `bluetooth` is not a universal requirement.

### What goes over the wire

The bridge carries radio commands, Reticulum packets and their framing. Private LXMF payloads remain encrypted by Reticulum, but announces, control traffic and transport metadata are not all secret. Bluetooth pairing does not replace Reticulum identity encryption. See [Cryptography & Protection](../concepts/cryptography-and-protection.md).

## Bluetooth Peer

Bluetooth Peer uses BLE GATT to carry Reticulum traffic. Where the platform permits, it scans and advertises; a platform may support only the central/scanning role. Ratspeak Core binds a discovered peer identity from a directly received, signature-verified LXMF announce. It does not require manual Bluetooth bonding or a shared room password.

The service UUID is `13370001-c7cb-4de2-98de-5d87fa06443d`. Older pre-1.1 builds use a different service UUID, so they do not find or connect to Ratspeak Core over Bluetooth Peer; update both devices. Normal setup does not require editing UUIDs. For the GATT service, framing, and what a compatible implementation needs, see [Bluetooth Peer protocol](../concepts/bluetooth-peer-protocol.md).

### Enabling it

In **Ratspeak Core**, open **Network** and turn on **Bluetooth Peer**. It stays on for 30 minutes. While it is on, **Stay on for** offers **10 min**, **30 min**, **1 hour**, or **Always**, and a new time counts from the moment you choose it. Ratspeak Core saves the choice and expiry; a timed session does not restart with a fresh interval when you reopen Ratspeak Core. Allow Bluetooth access and keep Ratspeak Core active while testing discovery; a saved preference cannot make a suspended or terminated process scan.

The interface can carry announces, links, resources and LXMF traffic. When a destination has several paths, Reticulum selects a route. An established Link stays on its selected interface: losing Bluetooth can close that Link, after which a new connection may find another path. Enabling LoRa at the same time does not guarantee interruption-free handoff.

### Desktop requirements

**Windows:** Bluetooth Peer cannot advertise yet. The peripheral/advertising implementation requires packaged-app Bluetooth capability, and Ratspeak Core **1.0.0** ships a Windows `.exe` installer with no MSIX package. Ratspeak Core reports that condition and continues central-only; the other device must advertise. Do not assume every Windows adapter supports both roles.

**Linux:** BlueZ must be running, the user must be allowed to access it, and the adapter must support LE advertising and a local GATT server. Some BlueZ configurations need experimental features for the server path. Use your distribution's guidance and the exact reported error before changing service configuration. Scanning success alone does not establish advertising support.

### Without the app: `rnsd-rs`

rsReticulum 1.5.3 and later can run Bluetooth Peer from the config file, so a Raspberry Pi or a server joins nearby phones' Bluetooth mesh with no app. Use a release archive (each is built with Bluetooth), or build with `cargo build --release --locked -p rns-tools --features ble`.

```ini
[interfaces]
  [[Bluetooth Peer]]
    type = BLEPeerInterface
    enabled = yes
```

The defaults match Ratspeak Core: Gateway mode, both roles, at most seven outgoing links. Only one `BLEPeerInterface` can be enabled per process. [Configuration reference](../reference/configuration-reference.md#interface-specific-keys) lists the keys. `rnstatus-rs` shows it as `BLEPeerInterface[Bluetooth Peer]` with its peer count, and the log shows connects, disconnects, and Bluetooth state at the default log level. Peers learn each other's identities from signed announces, as in Ratspeak Core.

A build without Bluetooth refuses to start with an enabled `BLEPeerInterface`, rather than skipping it.

**Linux.** The archives need `libdbus-1` installed (`apt install libdbus-1-3`; most desktop and Raspberry Pi OS images already have it). Debian 12, Ubuntu 24.04 and Raspberry Pi OS (bookworm) ship BlueZ 5.66 to 5.72 with a D-Bus policy that lets any local user use BlueZ, so a service account needs no `bluetooth` group membership. If the radio is off when `rnsd-rs` starts, it switches it on; if someone switches the radio off while it runs, it logs its status as `BluetoothOff` and waits for it to come back on. A radio blocked with `rfkill` cannot be switched on this way. On a machine with more than one adapter, `adapter = hci1` picks one; otherwise it uses `hci0`, or the lowest-numbered adapter if there is no `hci0`.

Use the systemd unit from [VPS & public backbone](../deployment/vps-and-backbone.md#3-create-the-systemd-service), with Bluetooth added to its `[Unit]` section so the daemon starts after BlueZ:

```ini
[Unit]
Description=Reticulum Transport Daemon (rnsd-rs)
After=network-online.target bluetooth.service
Wants=network-online.target bluetooth.service
```

**macOS.** CoreBluetooth asks for permission the first time Bluetooth Peer starts. Run from Terminal, the prompt names the terminal app; run by launchd, it names `rnsd-rs`, whose usage text is built into the binary. A launch agent in `~/Library/LaunchAgents/org.example.rnsd-rs.plist` keeps it running in your login session:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>org.example.rnsd-rs</string>
  <key>ProgramArguments</key>
  <array><string>/usr/local/bin/rnsd-rs</string><string>--service</string></array>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><dict><key>SuccessfulExit</key><false/></dict>
</dict></plist>
```

Load it with `launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/org.example.rnsd-rs.plist`.

**Windows.** `rnsd-rs` is not a packaged app, so it connects out to devices that advertise and reports once that it can't advertise itself.

### Use cases vs. LoRa

Use Bluetooth Peer for nearby devices without a shared LAN. Use an RNode when the radio path is needed to reach beyond those devices. Both can be enabled, but test the actual route and failure behavior before depending on a mixed network.

## iOS support

Ratspeak Core on iPhone and iPad supports BLE RNode and RNode TCP, and hides the USB radio option (iOS has no general USB serial). It runs inside an `NEPacketTunnelProvider` (about a 50 MiB memory limit). Grant Bluetooth permission when requested. For initial discovery and troubleshooting, keep Ratspeak Core in the foreground; Core Bluetooth background rules do not guarantee continuous peer discovery or advertising while suspended. See [Ratspeak Core on iPhone and iPad](../ratspeak-core/iphone-and-ipad.md).

A radio's TCP endpoint must be reachable from the phone and should be protected by the local network/VPN or bridge authentication. See [RNode over TCP](lora-and-rnode.md#rnode-over-tcp).

## Range and limits

Range, throughput, latency and battery use depend on the adapters, placement, interference, OS and foreground/background state. Test with the devices close together first, then test the intended location. A connection can be slower or less reliable than its nominal BLE data rate suggests.

Bluetooth Peer connects out to at most **seven** devices by default (`max_peers` changes it for a configured interface); devices that connect to it count separately. That is a software limit, not a promise that a phone can sustain seven useful simultaneous connections. Scanning, advertising and active traffic also consume power.

Use the Bluetooth Peer status in Ratspeak Core's **Network** screen and its events in **Activity** ([Ratspeak Core activity](../ratspeak-core/activity.md)) to narrow a failure. Its card says **Bluetooth is off**, **Needs permission**, **Not available on this device**, or **On · others can’t find this device** when one of those applies. **Nobody found yet** can mean no discovered peer, a missing permission, an unavailable advertising role, a peer on an incompatible version, or another connection problem. Include those states and the exact error in a report; do not assume every scan failure is a stale bond.
