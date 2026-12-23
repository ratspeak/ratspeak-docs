---
sidebar_label: FAQ
description: Frequently asked questions covering Ratspeak, Ratspeak Core, encryption, delivery, servers, hardware, voice, games, and licensing.
---

import Head from '@docusaurus/Head';

# Frequently asked questions

<Head>
  <script type="application/ld+json">
    {JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is Ratspeak?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ratspeak is a desktop and mobile messaging app built on Reticulum and LXMF in Rust (Ratspeak 2.0.0 running with Ratspeak Core 1.0.0). Private messages travel over internet, LAN, Bluetooth, or LoRa radio without a phone number or central account. The app also includes hub-hosted Channels, voice messages, experimental voice calls, and turn-based games.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is Ratspeak Core?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ratspeak Core is the network service and companion app that runs Reticulum and LXMF on your device. It manages identities, PIN lock, network connections and radios, live Activity, and optional Hosting (Servers, Channel hub, Offline Inbox, and Phone access), and stays running when you close Ratspeak so messages continue to arrive.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I need both apps?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Install both Ratspeak Core and Ratspeak on every platform (desktop and mobile). Ratspeak Core handles the network, radios, hosting, and identities; Ratspeak is the messaging app for chats, Channels, voice calls, and games.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I need the internet to use it?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Local networks (Wi-Fi/Ethernet), Bluetooth Peer, and LoRa RNode radios work completely off-grid as long as a physical or relayed path exists between peers.',
          },
        },
        {
          '@type': 'Question',
          name: 'What hardware do I need?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Any supported computer or phone works over internet or LAN right away. For off-grid LoRa, add a compatible RNode radio or a standalone Ratspeak Handheld.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are Reticulum and LXMF?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Reticulum provides cryptographic identities, mesh routing, and encrypted links across any physical medium. LXMF provides store-and-forward messaging on top of Reticulum. Ratspeak exchanges LXMF messages with compatible clients such as Sideband and NomadNet.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is it encrypted? Who can read my messages?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Private LXMF messages are end-to-end encrypted for the recipient; transport nodes and Offline Inboxes forward or store sealed blobs without plaintext access (though they can observe timing, sizes, and connection metadata). In Channels, the hub operator can read and forward messages.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is Ratspeak anonymous?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It is pseudonymous, not anonymous by default. Addresses derive from cryptographic keys rather than phone numbers, but TCP hubs see your connecting IP, public announces broadcast display names, and RF/timing metadata can be observed.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is my identity, and how do I move it?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Your identity is a cryptographic keypair deriving your LXMF address, managed in Ratspeak Core under Identity. New software identities have a 12-word BIP-39 recovery phrase; desktop users can also use a YubiKey 5 PIV token. Move your identity via your 12-word phrase or a PIN-encrypted .rsi export (neither restores message history).',
          },
        },
        {
          '@type': 'Question',
          name: 'How long do messages take to deliver?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Typical delivery times are under 1 second on local LAN (AutoInterface), 1 to 5 seconds over internet TCP or Backbone, 2 to 15 seconds for short text over direct LoRa (Medium Fast), 10 to 60+ seconds over multi-hop or slower LoRa presets, or held in an Offline Inbox until the recipient reconnects and syncs.',
          },
        },
        {
          '@type': 'Question',
          name: 'What happens if the recipient is offline?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Automatic delivery tries live delivery first; if that fails and an Offline Inbox is configured and reachable, Ratspeak stores the encrypted message there. Otherwise Keep trying to send queues retries for up to 24 hours.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are stamps?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A stamp is a small proof of work attached to announces, path requests, links, and messages to an Offline Inbox to make spam and floods expensive. Ratspeak generates stamps automatically; no coins are mined, and stamps are not a currency.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the maximum attachment size?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ratspeak has a default 1 MB receiver cap (Limit incoming messages to 1 MB). Offline Inboxes and slow LoRa links impose tighter practical limits, so keep radio attachments small and use the photo-resize dialog.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where are my settings stored?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Your shared profile (preferences, contacts, message history in SQLite, and per-identity Reticulum interface configs) lives inside .ratspeak/ under org.ratspeak.desktop (or RATSPEAK_DATA_DIR). Ratspeak Core stores its own app preferences separately under org.ratspeak.core.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is auto-announce, and what is the default?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'An announce broadcasts your destination so peers learn a route back to you. Auto-announce defaults to 1 hour under Settings -> Privacy and blocking -> Announces -> Auto-announce in Ratspeak, or choose Never and announce manually.',
          },
        },
        {
          '@type': 'Question',
          name: 'Why are the public Ratspeak servers TCP addresses?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ruby, Emerald, and Diamond are transport entrypoints into Reticulum over IP, not accounts you sign into. You can join them, use community hubs under Unofficial, or run your own server.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I run Ratspeak headless or run my own Offline Inbox?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Run ratspeakd controlled by ratspeakctl for headless Ratspeak Core, or run standalone rnsd-rs (transport) and lxmd-rs (Offline Inbox) servers. You can also turn on Host an Offline Inbox in Ratspeak Core Hosting on desktop and Android.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I make voice calls?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes — experimental one-to-one live calls over rsLXST work over any live Reticulum path (constrained links switch to Hold to talk), and you can send recorded LXMF voice messages that support Offline Inbox.',
          },
        },
        {
          '@type': 'Question',
          name: 'What games are built in, and do they work with Sideband/NomadNet?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Chess, Tic-Tac-Toe, and Four in a Row run peer-to-peer over LXMF via LRGP with no game server. Non-LRGP clients show readable fallback text such as [LRGP TTT] Move 3 instead of an interactive board.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I get the mobile apps?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Install both Ratspeak Core and Ratspeak from ratspeak.org/download.html#mobile: iPhone and iPad apps install from the App Store (iOS 17.0+ for Ratspeak Core, iOS 15.0+ for Ratspeak), and Android APKs (Android 9+ / API 28) can be downloaded from ratspeak.org/download.html#mobile or GitHub releases.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is my YubiKey or Nitrokey supported?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Experimental desktop hardware-key identities in Ratspeak Core target YubiKey 5-class PIV tokens. Do not assume other PIV tokens are supported; mobile uses software identities.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is Ratspeak free and open source?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes — Ratspeak, Ratspeak Core, rsReticulum, rsLXMF, and ratspeak-handheld are published under the Reticulum License. Voice builds include rsLXST under Mark Qvist non-commercial LXST terms, and the Ratspeak Core phone-access bridge crates are under the PolyForm Noncommercial License 1.0.0.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where can I get help?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Start with Troubleshooting in the docs or ratspeak.org/support.html. Include your Ratspeak Core and Ratspeak versions, OS, and reproduction steps, and never share recovery phrases, private keys, PINs, or RPC control keys.',
          },
        },
      ],
    })}
  </script>
</Head>

## Basics

### What is Ratspeak?
Ratspeak is a desktop and mobile messaging app built on Reticulum and LXMF in Rust (current release: **Ratspeak 2.0.0**, running with **Ratspeak Core 1.0.0**). Private messages travel over internet, LAN, Bluetooth, or LoRa radio without a phone number or central account. The app also includes hub-hosted Channels, voice messages, experimental voice calls, and turn-based games.

### What is Ratspeak Core?
Ratspeak Core is the network service and companion app that runs Reticulum and LXMF on your device. It manages your identities, PIN lock, network connections and radios, live **Activity**, and optional **Hosting** (Servers, Channel hub, Offline Inbox, and Phone access). It stays running when you close Ratspeak so messages continue to arrive. See [Ratspeak Core overview](../ratspeak-core/overview.md).

### Do I need both apps?
Yes. Install both **Ratspeak Core** and **Ratspeak** on every platform (desktop and mobile). **Ratspeak Core** handles the network, radios, hosting, and identities; **Ratspeak** is the messaging app for chats, Channels, voice calls, and games. See [Install and platform setup](../getting-started/install-and-platform-setup.md).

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
Your identity is a cryptographic keypair deriving your LXMF address, managed in **Ratspeak Core → Identity**. New software identities have a 12-word BIP-39 recovery phrase; desktop users can also use a YubiKey 5 PIV token. Move your identity via your 12-word phrase or a PIN-encrypted `.rsi` export (**Identity → Export…** / **Import or restore**). Neither restores message history — see [Identity, security, and backups](../ratspeak-core/identity.md).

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
Your shared profile (preferences, contacts, and message history in SQLite, plus per-identity Reticulum interface configs) lives inside `.ratspeak/` under `org.ratspeak.desktop` (`~/Library/Application Support/org.ratspeak.desktop` on macOS, `%APPDATA%\org.ratspeak.desktop` on Windows, `~/.local/share/org.ratspeak.desktop` on Linux, or `RATSPEAK_DATA_DIR`). **Ratspeak Core** stores its own app preferences separately under `org.ratspeak.core`. See [Where your data lives](../getting-started/install-and-platform-setup.md#where-your-data-lives).

---

## Networking and servers

### What is auto-announce, and what is the default?
An announce broadcasts your destination so peers learn a route back to you. Auto-announce defaults to **1 hour** under **Settings → Privacy and blocking → Announces → Auto-announce** in **Ratspeak**, or choose **Never** and announce manually.

### Why are the public Ratspeak servers TCP addresses?
Ruby, Emerald, and Diamond are transport entrypoints into Reticulum over IP — not accounts you sign into. You can join them, use community hubs under **Unofficial**, or [run your own server](../deployment/vps-and-backbone.md).

### Can I run Ratspeak headless or run my own Offline Inbox?
Yes. To run **Ratspeak Core** without a desktop window, run `ratspeakd` and control it with `ratspeakctl` — see [Headless setup](../ratspeak-core/headless.md). For always-on standalone servers, run **`rnsd-rs`** (relay/transport) and **`lxmd-rs`** (Offline Inbox) — see [Infrastructure overview](../deployment/infrastructure-and-ops.md). You can also turn on **Ratspeak Core → Hosting → Offline Inbox → Host an Offline Inbox** (not on iPhone and iPad).

---

## Voice, games, and hardware

### Can I make voice calls?
Yes — experimental one-to-one live calls over `rsLXST` work over any live Reticulum path (from contacts or direct zero-hop peers; constrained links switch to **Hold to talk**). You can also send recorded LXMF voice messages (which support Offline Inbox). See [Voice messages & calls](../using-ratspeak/voice-and-calls.md).

### What games are built in, and do they work with Sideband/NomadNet?
**Chess**, **Tic-Tac-Toe**, and **Four in a Row** run peer-to-peer over LXMF via [LRGP](../developers/lrgp.md) with no game server. Non-LRGP clients show readable fallback text (e.g. `[LRGP TTT] Move 3`) instead of an interactive board.

### How do I get the mobile apps?
Install both **Ratspeak Core** and **Ratspeak** from the [mobile downloads page](https://ratspeak.org/download.html#mobile):
- **iPhone and iPad:** Install both from the App Store. **Ratspeak Core** requires iOS 17.0+ and **Ratspeak** iOS 15.0+.
- **Android:** Download both APKs (Android 9+ / API 28) from [ratspeak.org/download.html#mobile](https://ratspeak.org/download.html#mobile) or GitHub releases ([Ratspeak Core](https://github.com/ratspeak/ratspeak-core/releases) and [Ratspeak](https://github.com/ratspeak/Ratspeak/releases)).

### Is my YubiKey or Nitrokey supported?
Experimental desktop hardware-key identities in **Ratspeak Core** target **YubiKey 5-class PIV tokens**. Do not assume other PIV tokens are supported; mobile uses software identities.

---

## Licensing and help

### Is Ratspeak free and open source?
Yes — **Ratspeak**, **Ratspeak Core**, `rsReticulum`, `rsLXMF`, and `ratspeak-handheld` are published under the **Reticulum License** (free to use, modify, distribute, and sell with three conditions: no harm-built systems, no AI/LLM training, and keeping notices). Two components have separate non-commercial terms: `rsLXST` (voice) is under Mark Qvist's separate non-commercial LXST license, and the **Ratspeak Core** phone-access bridge (`crates/ratspeak-bridge` and `crates/ratspeak-bridge-runtime`) is under the **PolyForm Noncommercial License 1.0.0** (for commercial use, contact `mail@ratspeak.org`). See [Licenses](licenses.md) for the complete component table.

### Where can I get help?
Start with [Troubleshooting](troubleshooting.md) or the [support page](https://ratspeak.org/support.html). Include your **Ratspeak Core** and **Ratspeak** versions, OS, and reproduction steps — never share recovery phrases, private keys, PINs, or RPC control keys.
