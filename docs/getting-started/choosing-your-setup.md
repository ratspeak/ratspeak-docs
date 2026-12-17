---
sidebar_label: Choosing your setup
description: Pick the right Ratspeak setup for desktop, Android, iPhone and iPad, headless servers, LoRa radios, or standalone handhelds.
---

# Choosing your setup

On computers, phones, and tablets, install **Ratspeak Core** (1.0.0) and **Ratspeak** (2.0.0) together as a pair. Ratspeak Core owns your database, identities, connections, backups, and hosting. Ratspeak is the messenger.

If you want a self-contained device with a built-in radio, run **Ratspeak Handheld** on supported hardware. For an always-on server without a window, run headless `ratspeakd` and `ratspeakctl`.

## Pick a platform

| Platform | What to install | How it stays connected | Best for |
|---|---|---|---|
| **macOS, Windows, Linux** | Ratspeak Core + Ratspeak | Menu bar or system tray; starts at login by default | Daily messaging, hosting a server, channel hub, Offline Inbox, or Phone access |
| **Android** | Ratspeak Core + Ratspeak (APKs) | Foreground service (`Ratspeak Core`) | Mobile messaging with internet, Wi-Fi, Bluetooth Peer, or USB/Bluetooth/Wi-Fi RNode |
| **iPhone and iPad** | Ratspeak (App Store) + Ratspeak Core (TestFlight) | System VPN setting (`NEPacketTunnelProvider`) | Mobile messaging with internet, Wi-Fi, Bluetooth Peer, or Bluetooth/Wi-Fi RNode |
| **Servers (headless)** | `ratspeakd` and `ratspeakctl` (or `rnsd-rs` / `lxmd-rs`) | Background service with no window | Always-on network hosts, relays, and infrastructure |
| **Handhelds** | Ratspeak Handheld firmware | Built-in LoRa radio (varies by board) | Self-contained off-grid messaging, or acting as an RNode for another device |

## Desktop (macOS, Windows, and Linux)

Install both [Ratspeak Core and Ratspeak](install-and-platform-setup.md). Ratspeak Core starts at login by default and stays in the macOS menu bar or the Windows and Linux system tray, so you stay reachable even while Ratspeak is closed.

You can connect over the internet, a local Wi-Fi or LAN network, Bluetooth Peer, or a compatible LoRa radio (RNode). Desktop Ratspeak Core also supports hosting servers (including Backbone), a channel hub, an Offline Inbox (also called a propagation node), and Phone access for your iPhone or iPad.

Minimum desktop requirements: macOS 13.0 or later, 64-bit Windows (`x64`), or Linux (`x86_64`, plus `arm64` `.deb` packages).

## Desktop with an internet server \{#ratspeak-desktop--a-tcp-hub}

In Ratspeak Core's **Network** view, turn on **Internet** and join an official Ratspeak server (**Ruby**, **Emerald**, or **Diamond**), pick a community server under **Unofficial**, or choose **Add your own server** and enter its address and port.

A server connects you to the Reticulum destinations it can reach; it does not make every user reachable. See [Network](../ratspeak-core/network.md) for connection options and [IP, LAN and I2P](../networking/ip-internet-and-i2p.md) for protocol details.

## Android, iPhone, and iPad

Install both **Ratspeak Core** and **Ratspeak** on your phone or tablet:

- **Android (9+ / API 28):** Install both APKs from [ratspeak.org/download.html#mobile](https://ratspeak.org/download.html#mobile) or each app's GitHub releases (Google Play listings come later). Both APKs must be signed with the same key, which is true for official releases. Ratspeak Core supports USB-OTG, Bluetooth, and Wi-Fi RNode radios where your device and radio support them. See [Android](../ratspeak-core/android.md).
- **iPhone and iPad:** Install **Ratspeak** from the App Store and **Ratspeak Core** via Apple's TestFlight while its App Store listing is in review. Ratspeak Core requires iOS 17.0 or later and Ratspeak requires iOS 15.0 or later, so running the pair requires iOS 17.0 or later. iPhone and iPad do not support general USB serial radios; connect an RNode over Bluetooth or a Wi-Fi TCP bridge. See [iPhone and iPad](../ratspeak-core/iphone-and-ipad.md).

Bluetooth Peer connects compatible nearby devices without a radio or Wi-Fi router. Capabilities vary by platform: on Windows, Bluetooth Peer cannot advertise yet, and on Linux it requires BlueZ with GATT server and LE advertising support. Check [Bluetooth interfaces](../networking/bluetooth-interfaces.md) before relying on it.

## Adding a LoRa radio (RNode)

An RNode provides the LoRa radio while Ratspeak Core manages the link and Ratspeak provides messaging. Connect an RNode in Ratspeak Core under **Network → Radio → Set up a radio** over **Bluetooth**, **USB** (not available on iPhone and iPad), or **Wi-Fi**.

:::note[Wi-Fi RNode on desktop]
Default desktop builds omit the `rnode-tcp` feature, so choosing **Wi-Fi** reports `"RNode TCP unsupported on this build"` unless you build with `rnode-tcp`. Android and iOS builds enable it.
:::

T-Deck Plus, T-Pager, and Cardputer Adv can also run the RNode mode included in Ratspeak Handheld. Boot them into RNode mode when Ratspeak Core controls their radio. See [LoRa and RNode](../networking/lora-and-rnode.md) and [supported boards](../hardware/rnode-and-supported-boards.md).

## Standalone handhelds \{#just-an-rsdeck-or-rscardputer}

Ratspeak Handheld is the shared firmware for these devices:

| Device | Available modes |
|---|---|
| LilyGO T-Deck Plus | Standalone messenger and RNode |
| LilyGO T-Pager with SX1262 | Standalone messenger and RNode |
| M5Stack Cardputer Adv | Standalone messenger and RNode; Cap LoRa-1262 required for LoRa |
| Elecrow ThinkNode M9 | Standalone messenger |

The firmware uses rsReticulumLite and rsLXMFLite. Older material may call the device builds rsDeck, rsPager, or rsCardputer; current downloads come from the [Ratspeak Handheld releases](https://github.com/ratspeak/ratspeak-handheld/releases).

Use the [flashing guide](../hardware/flashing-firmware.md) to pick the right image, then read the [handheld guide](../hardware/handheld-guide.md) for controls, messaging, and storage. Hardware, input methods, and features vary by device.

## Servers and always-on nodes

Run headless `ratspeakd` and `ratspeakctl` (from the Ratspeak Core releases) when you want a server without a graphical window. See [Headless servers](../ratspeak-core/headless.md).

For standalone Reticulum and LXMF infrastructure daemons, run `rnsd-rs` (with `lxmd-rs` for an Offline Inbox). See [Infrastructure and ops](../deployment/infrastructure-and-ops.md) and [Offline Inbox with lxmd-rs](../deployment/offline-inbox-lxmd.md).

A separate server is optional. You do not need one to use Ratspeak and Ratspeak Core.

## What you need to send a message

To message someone, you need an identity in Ratspeak Core, an active connection, and a route to the recipient or to an Offline Inbox. Local network, Bluetooth Peer, and radio links work without internet access. Internet servers require an internet connection. No central account or public IP address is required.

Continue with [Install and platform setup](install-and-platform-setup.md), or read [Upgrading from Ratspeak 1.x](upgrading-from-ratspeak-1x.md) if you already use Ratspeak 1.x on desktop.
