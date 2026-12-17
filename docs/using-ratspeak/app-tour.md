---
sidebar_label: App tour
description: Where views live in Ratspeak on desktop and mobile, and what lives in Ratspeak Core.
---

# App tour

**Ratspeak** and **Ratspeak Core** work together as a pair on every platform. Install both apps. You chat, call, and play games in **Ratspeak**. **Ratspeak Core** runs the background host (`ratspeakd`) and handles your network, hosting, Activity log, and identities.

## Ratspeak navigation

On **desktop**, views sit in the left sidebar (with **You and the network** in the footer). On **mobile**, the bottom bar holds **Peers**, **Messages**, **Channels**, and **Menu**, and secondary views live inside **Menu**.

| View | Desktop | Mobile | What it does |
|---|---|---|---|
| **Home** | Sidebar | — | Session overview and quick actions. |
| **Messages** | Sidebar | Bottom bar | Private end-to-end encrypted LXMF conversations, voice messages, attachments, and local search. |
| **Channels** | Sidebar | Bottom bar | Shared hub-hosted text channels. |
| **Calls** | Sidebar (builds with `lxst-voice`) | **Menu** (builds with `lxst-voice`) | Experimental one-to-one live voice calls. |
| **Games** | Sidebar | **Menu** | Turn-based LRGP games (Chess, Tic-Tac-Toe, and Four in a Row) over LXMF. |
| **Contacts** | Sidebar | **Menu** | Your local address book, QR contact cards, nicknames, and blocking. |
| **Peers** | Sidebar | Bottom bar | Recently heard Reticulum nodes, hop counts, last-heard routes, and quick messaging. |
| **Profile** | Sidebar | **Menu** | Your display name, status, and QR contact card. |
| **Settings** | Sidebar | **Menu** | Eight sections: General, Appearance, Notifications, Privacy and blocking, Network, Offline Inbox, Storage, and About. |
| **You and the network** | Sidebar footer | — | Connection status and quick controls. |
| **Ratspeak Core** | — | **Menu** | Quick controls and a shortcut to open the **Ratspeak Core** app. |

## What lives in Ratspeak Core

Open **Ratspeak Core** to manage the host (`ratspeakd`), connections, hosting, logs, and identities. See the [Ratspeak Core overview](../ratspeak-core/overview.md) for details. Its five top-level sections are:

| Section | What it does | Guide |
|---|---|---|
| **Network** | Manage **Internet**, **Bluetooth Peer**, **Local Network**, and **Radio** connections, send announces, and discover servers. | [Network](../ratspeak-core/network.md) |
| **Hosting** | Host servers, a **Channel hub** (desktop), an **Offline Inbox**, or **Phone access** (desktop). | [Hosting](../ratspeak-core/hosting.md) |
| **Activity** | Local diagnostic event feed for network traffic, messages, stamps, channels, calls, and automatic spam drops. | [Activity](../ratspeak-core/activity.md) |
| **Identity** | Active identity, 12-word recovery phrase, PIN, Auto-lock, YubiKey (desktop), and backups. | [Identity](../ratspeak-core/identity.md) |
| **Settings** | Host preferences, Developer mode, cache clearing, and **Reset everything**. | [Settings](../ratspeak-core/settings.md) |

## Quick gestures and everyday actions

- **Manual announce:** Select **Announce** on **Home** (desktop) or tap and hold the bottom bar (mobile). **Ratspeak Core → Network** also has **Announce** at the top.
- **Choose a delivery method for one message:** Hold **Send** to pick **Opportunistic**, **Direct**, **Offline Inbox**, or **Paper**. A regular tap always uses **Automatic**.
- **Conversation actions:** Right-click (desktop) or press and hold (mobile) a conversation row to **Mute**, **Unmute**, or **Delete…**. Press and hold or right-click a message for reactions, **Reply**, **Copy**, or **Select**.
- **Multiple threads with one person:** Open **Conversation options → New conversation** to start a named side thread shown as a chip under the header.
- **Quit the app:** On desktop, select **Quit Ratspeak** at the bottom of **Settings**, then choose **Quit Ratspeak** (Ratspeak Core keeps running) or **Also turn off Ratspeak Core**. On Android, **Shut down** closes Ratspeak and turns off Ratspeak Core too.

## Next steps

- Send private messages in [Messaging and contacts](messaging-and-contacts.md).
- Join shared rooms in [Channels](channels.md).
- Check peers and connection controls in [Network and peers](network-and-peers.md).
- Manage interfaces, hosting, and identities in [Ratspeak Core](../ratspeak-core/overview.md).
- See all shortcuts in [Keyboard shortcuts and controls](../reference/keyboard-shortcuts.md).
