---
sidebar_position: 1
description: How Ratspeak Core, Ratspeak, Ratspeak Handheld, and the Rust protocol libraries fit together across desktop, mobile, servers, and microcontrollers.
---

# Ratspeak ecosystem

Ratspeak pairs two apps on desktop and mobile — **Ratspeak Core** and **Ratspeak** — alongside Rust networking and messaging libraries and handheld firmware. Install both apps together on desktop or mobile; you do not need to install the protocol libraries separately.

For messaging, start with [Choosing your setup](../getting-started/choosing-your-setup.md). For an always-on transport node or Offline Inbox, use [Infrastructure & Ops](../deployment/infrastructure-and-ops.md).

## How the pieces stack

```mermaid
flowchart TB
    classDef rsAccent stroke-width:1.5px
    classDef rsMuted stroke-width:1.25px

    Apps["<b>Applications &amp; Devices</b><br/>Ratspeak Core &amp; Ratspeak (Desktop / Mobile) · Handheld (ESP32-S3) · CLI Tools"]:::rsAccent
    Mid["<b>Messaging, Voice &amp; Games</b><br/>rsLXMF / Lite · rsLXST (Voice) · LRGP (Games) · LXMFace"]
    Net["<b>Reticulum Transport &amp; Cryptography</b><br/>rsReticulum / Lite · Identities · Links · Resources · Stamps"]
    Phys["<b>Physical &amp; Overlay Carriers</b><br/>LoRa (RNode) · LAN · TCP / Backbone · Bluetooth · Serial · I2P"]:::rsMuted

    Apps --> Mid --> Net --> Phys
```

- **Ratspeak Core** runs your Reticulum network host (`ratspeakd`), embedding `rsReticulum`, `rsLXMF`, `rsLXST`, and `lrgp-rs`. It owns your identities, database, connections, radios, backups, and hosting (Offline Inbox, Channels hubs, and relaying), and includes the desktop/mobile app and the `ratspeakctl` CLI.
- **Ratspeak** is the desktop and mobile messenger that connects to Ratspeak Core on the same device. It provides private LXMF conversations, Offline Inbox delivery, turn-based games, the voice call UI, and Channels through hubs, which have a different privacy model from private LXMF chats.
- **rsReticulum** handles packets, identities, announces, paths, links, resources, and interfaces. It also supplies `rnsd-rs` and the command-line tools.
- **rsLXMF** adds signed messages, delivery methods, propagation storage, stamps, and tickets. Ratspeak provides the conversation UI above Ratspeak Core.
- **rsLXST** is the experimental voice and media layer over Reticulum. It runs inside Ratspeak Core's host while Ratspeak renders the call UI.
- **Ratspeak Handheld** is the unified firmware for T-Deck Plus, T-Pager, Cardputer Adv, and M9. Its protocol core uses `rsReticulumLite` and `rsLXMFLite`. The earlier `rsDeck`, `rsPager`, and `rsCardputer` repositories are historical projects.
- **LRGP** carries turn-based game messages in LXMF fields. Ratspeak includes Chess, Tic-Tac-Toe, and Four in a Row.
- **LXMFace** is a standalone deterministic avatar library.
- **Hardware identities** use the `rns-ratkey` PIV integration in desktop Ratspeak Core. The token performs private-key operations; mobile Ratspeak Core uses software identities.

## Quick reference

The table lists current releases; Ratspeak Core and Ratspeak build on the same protocol releases.

| Component | Role | Start here |
|---|---|---|
| [Ratspeak Core](../ratspeak-core/overview.md) | Network app, host (`ratspeakd`), and `ratspeakctl`; release 1.0.0 | [Install & platform setup](../getting-started/install-and-platform-setup.md) |
| [Ratspeak](../what-is-ratspeak.mdx) | Messenger app (pairs with Ratspeak Core); release 2.0.0 | [Install & platform setup](../getting-started/install-and-platform-setup.md) |
| [rsReticulum](../developers/rsreticulum.md) | Rust networking stack and node tools; release 1.6.0 | [Infrastructure & Ops](../deployment/infrastructure-and-ops.md) |
| [rsLXMF](../developers/rslxmf.md) | Rust messaging library and `lxmd-rs`; release 1.6.0 | [Offline Inbox (`lxmd-rs`)](../deployment/offline-inbox-lxmd.md) |
| [rsLXST](../developers/rslxst.md) | Experimental voice component; release 0.6.0 | [Voice & calls](../using-ratspeak/voice-and-calls.md) |
| [Ratspeak Handheld](../hardware/handheld-guide.md) | Beta firmware 2.4.0; supported modes depend on board | [Flashing firmware](../hardware/flashing-firmware.md) |
| [LRGP](../developers/lrgp.md) | Standalone Rust/Python game protocol; `lrgp-rs` 0.4.3 | [Games](../using-ratspeak/games.md) |
| [LXMFace](../developers/lxmface.md) | Avatar library for application developers | [Developers overview](../developers/overview.md) |
| [Ratkey](../developers/ratkey.md) | Experimental hardware identity work and desktop PIV integration | [Identity & backups](../ratspeak-core/identity.md) |

Ratspeak Core 1.0.0 and Ratspeak 2.0.0 use `rsReticulum` 1.6.0, `rsLXMF` 1.6.0, `rsLXST` 0.6.0, and `lrgp-rs` 0.4.3, targeting Reticulum 1.6.2, LXMF 1.3.2, and LXST 0.6.0. Each repository's dependency manifest (`release/dependency-set.json`) selects exact commits; see [Building from source](../reference/building-from-source.md).

## For users

Install both Ratspeak Core and Ratspeak on every computer, phone, or tablet. Ratspeak Core manages your network, hosting, activity, identity, and settings, while Ratspeak provides messaging. A standalone handheld can message without a phone; RNode mode turns supported hardware into a radio for a host running Ratspeak Core. M9 has a Standalone image only in handheld 2.4.0.

Ratspeak can exchange LXMF messages with other Reticulum clients such as Sideband and NomadNet when there is a path and both applications support the content being sent. App-specific games, voice, or Channels are separate capabilities.

## For operators

Run `rnsd-rs` with transport enabled to relay traffic for other nodes, and add `lxmd-rs` to host an Offline Inbox (also called a propagation node) that stores recipient-encrypted messages for later pickup. You can also run Ratspeak Core headless on a server with `ratspeakd` and `ratspeakctl` (see [Headless mode](../ratspeak-core/headless.md)). A Channels hub is a separate role: it reads and forwards room messages, unlike an Offline Inbox, which cannot read what it holds.

## For developers

Use `rsReticulum` for networking, `rsLXMF` for messaging, `LRGP` for game messages, or `LXMFace` for avatars. To talk to a local Ratspeak Core host, use `ratspeak-api`, `ratspeak-ipc-client`, or `ratspeakctl` (see [Host IPC reference](../reference/tauri-ipc-reference.md)). Each repository's README and API reference describe its integration boundary. `rsLXST`, the voice component, is licensed for Ratspeak only and is not offered for other applications (see [Licenses](../reference/licenses.md)).
