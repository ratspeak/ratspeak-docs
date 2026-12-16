---
sidebar_label: FAQ
description: Categorized frequently asked questions covering Ratspeak basics, encryption, delivery, servers, hardware, voice, games, and licensing.
---

# Frequently asked questions

## Basics

### What is Ratspeak?
Ratspeak is a desktop and mobile messaging app built on Reticulum and LXMF in Rust. Private messages travel over internet, LAN, Bluetooth, or LoRa radio without a phone number or central account. The app also includes hub-hosted Channels, voice messages, experimental voice calls, and turn-based games.

### Do I need the internet to use it?
No. Local networks (Wi-Fi/Ethernet), Bluetooth Peer, and LoRa RNode radios work completely off-grid as long as a physical or relayed path exists between peers.

### What hardware do I need?
Any supported computer or phone works over internet or LAN right away. For off-grid LoRa, add a compatible RNode radio or a standalone [Ratspeak Handheld](../hardware/rnode-and-supported-boards.md).

### What are Reticulum and LXMF?
Reticulum provides cryptographic identities, mesh routing, and encrypted links across any physical medium. LXMF provides store-and-forward messaging on top of Reticulum. Ratspeak exchanges LXMF messages with compatible clients such as Sideband and NomadNet (app-specific extras like formatting, reactions, and games require support on both ends).

---

## Privacy and security

### How is it encrypted? Who can read my messages?
Private LXMF messages are end-to-end encrypted for the recipient — transport nodes and Offline Inboxes forward or store sealed blobs without plaintext access (though they can observe timing, sizes, and connection metadata).

:::warning[Channels are not end-to-end encrypted]
In **Channels**, the hub operator can read and forward messages. Never use a channel when you need private end-to-end encryption.
:::

### Is Ratspeak anonymous?
It is **pseudonymous**, not anonymous by default. Addresses derive from cryptographic keys rather than phone numbers, but TCP hubs see your connecting IP, public announces broadcast display names, and RF/timing metadata can be observed. Read [Cryptography and protection](../concepts/cryptography-and-protection.md) before relying on a specific privacy property.

### What is my identity, and how do I move it?
Your identity is a cryptographic keypair deriving your LXMF address. New software identities have a 12-word BIP-39 recovery phrase; desktop users can also use a YubiKey 5 PIV token. Move your identity via your 12-word phrase or a PIN-encrypted `.rsi` export (**Identity → Export…** / **Import or restore**). Neither restores message history — see [Identity, security, and backups](../using-ratspeak/identity-and-backups.md).

---

## Messaging and delivery

### How long do messages take to deliver?

| Transport path | Typical delivery time |
|---|---|
| Local LAN (`AutoInterface`) | `< 1 second` |
| Internet TCP / Backbone | `1 – 5 seconds` |
| Direct LoRa (Medium Fast) | `2 – 15 seconds` (short text) |
| Multi-hop LoRa / Slow preset | `10 – 60+ seconds` |
| Offline Inbox (store-and-forward) | Held until recipient reconnects and syncs |

### What happens if the recipient is offline?
Automatic delivery tries live delivery first; if that fails and an [Offline Inbox](../using-ratspeak/offline-inbox.md) is configured and reachable, Ratspeak stores the encrypted message there. Otherwise **Keep trying to send** queues retries for up to 24 hours.

### What are stamps?
A stamp is a small proof of work that a device attaches to announces, path requests, links, and messages to an Offline Inbox. It keeps spam and floods expensive. Ratspeak makes stamps for you: an Offline Inbox asks a stamp cost, and your device makes that stamp before handing a message over. No coins are mined, and stamps are not a currency. See [How stamps work](../concepts/stamps-ingress-and-blackholes.md#how-stamps-work).

### What is the maximum attachment size?
Ratspeak's **Limit incoming messages to 1 MB** receiver cap is on by default. Offline Inboxes and slow LoRa links impose tighter practical limits — keep radio attachments small and use the photo-resize dialog.

### Where are my settings stored?
Preferences, contacts, and message history live in your local SQLite database inside `.ratspeak/`; per-identity Reticulum interface configs live alongside it. See [Where your data lives](../getting-started/install-and-platform-setup.md#where-your-data-lives).

---

## Networking and servers

### What is auto-announce, and what is the default?
An announce broadcasts your destination so peers learn a route back to you. Auto-announce defaults to **1 hour** (30 minutes in Ratspeak 1.1.0 and earlier) under **Settings → Network → Auto-announce**, or choose **Never** and announce manually.

### Why are the public Ratspeak servers TCP addresses?
Ruby, Emerald, and Diamond are transport entrypoints into Reticulum over IP — not accounts you sign into. You can join them, use community hubs under **Unofficial**, or [run your own server](../deployment/vps-and-backbone.md).

### Can I run Ratspeak headless or run my own Offline Inbox?
The Ratspeak app is graphical. For always-on headless servers, run **`rnsd-rs`** (transport) and **`lxmd-rs`** (Offline Inbox) — see [Infrastructure overview](../deployment/infrastructure-and-ops.md). You can also enable **Settings → Offline Inbox → Host an Offline Inbox** inside the desktop app.

---

## Voice, games, and hardware

### Can I make voice calls?
Yes — experimental one-to-one live calls over `rsLXST` work over any live Reticulum path (from contacts or direct zero-hop peers; constrained links switch to **Hold to talk**). You can also send recorded LXMF voice messages (which support Offline Inbox). See [Voice messages & calls](../using-ratspeak/voice-and-calls.md).

### What games are built in, and do they work with Sideband/NomadNet?
**Chess**, **Tic-Tac-Toe**, and **Four in a Row** run peer-to-peer over LXMF via [LRGP](../developers/lrgp.md) with no game server. Non-LRGP clients show readable fallback text (e.g. `[LRGP TTT] Move 3`) instead of an interactive board.

### How do I get the mobile app?
Download Android APKs from [ratspeak.org/download.html](https://ratspeak.org/download.html) or GitHub releases, and join the iOS public beta via TestFlight.

### Is my YubiKey or Nitrokey supported?
Experimental desktop hardware-key identities target **YubiKey 5-class PIV tokens**. Do not assume other PIV tokens are supported; mobile uses software identities.

---

## Licensing and help

### Is Ratspeak free and open source?
Yes — Ratspeak, `rsReticulum`, `rsLXMF`, and `ratspeak-handheld` are published under the **Reticulum License** (free to use, modify, distribute, and sell with three conditions: no harm-built systems, no AI/LLM training, and keeping notices). Voice builds include `rsLXST` under Mark Qvist's separate non-commercial LXST license. See [Licenses](licenses.md) for the complete component table.

### Where can I get help?
Start with [Troubleshooting](troubleshooting.md) or the [support page](https://ratspeak.org/support.html). Include your Ratspeak version, OS, and reproduction steps — never share recovery phrases, private keys, PINs, or RPC control keys.
