---
sidebar_label: Settings
description: Overview of the nine Ratspeak Settings sections covering messages, appearance, notifications, privacy, network policy, and storage.
---

# Settings

**Settings** controls how Ratspeak sends messages, looks, notifies, protects privacy, and manages storage. Identity creation, recovery phrases, PINs, Auto-lock, YubiKeys, and backups live on their own dedicated page: [Identity, security, and backups](identity-and-backups.md).

## Settings at a glance

| Section | What it controls |
|---|---|
| **General** | **Identity** shortcut; **Keep trying to send**, **Limit incoming messages to 1 MB**, **Paper messages**, **Message titles**; **Channel hosting** (desktop); **Vibration** (mobile); **Window** options (tray icon & decorations on Linux, close button on Windows) |
| **Appearance** | **Theme** (Ratspeak, Nord default, Everforest, Gruvbox, Catppuccin, Rosé Pine), **Color mode** (Light/Dark/System), and **Text size** (90%–150%) |
| **Notifications** | **Notifications**, **Previews** (Name and message / Name only / Neither), and Android **Background battery access** |
| **Privacy and blocking** | **Blocked people**, **Hide known spam peers**, **Protect Activity identities**, **Announce Ratspeak features**, **Trusted websites** |
| **Network** | **Auto-announce**, **Relay for other devices**, Android **Reconnect radios**, **Discovery**, **Private network**, **Network stamps**, **Links** |
| **Offline Inbox** | Store-and-forward mode (Automatic / Manual / Off) and hosting an inbox; see [Offline Inbox](offline-inbox.md) |
| **Storage** | **Clear routes**, **Clear peers**, bulk message/contact deletion, and **Reset Ratspeak** |
| **Developer** | **Developer mode** and attaching to another local Reticulum daemon; see [Shared instances](../networking/shared-instances-and-topologies.md) |
| **About** | App version, **Check for updates**, policies, and [Licenses](../reference/licenses.md) |

**Shut down** at the bottom of Settings (desktop and Android) stops all Ratspeak and Reticulum services cleanly and exits the app.

## Sending & General

- **Keep trying to send (on by default):** Queues messages that cannot send immediately and retries for up to 24 hours.
- **Limit incoming messages to 1 MB (on by default):** Receiver-side cap rejecting oversized incoming messages and attachments.
- **Paper messages (off by default):** Adds **Open a paper message** to the New message menu; see [Paper messages](messaging-and-contacts.md#paper-messages).
- **Message titles (off by default):** Adds a **Title** field above the message box (incoming titles always display in bold).

## Network policy

- **Auto-announce & Relay for other devices:** See [Network and peers](network-and-peers.md#transport-mode) (Auto-announce defaults to **1 hour** in 1.1.1; 30 minutes in 1.1.0 and earlier).
- **Network stamps:** Ratspeak stamps its own announces and path requests, so nodes that require [stamps](../concepts/stamps-ingress-and-blackholes.md#how-stamps-work) forward your traffic. **Require stamps from others** (off by default) drops traffic without stamps; older software doesn't stamp, so it won't be heard.
- **Links → Link MTU discovery (on by default):** Negotiates larger packet sizes on fast links for quicker transfers.
- **Reconnect radios (Android):** Reconnects Bluetooth radios automatically when available.

Changing Discovery, Private network, Network stamps, or Link MTU briefly restarts the network runtime.

## Notifications and background connection

- **Notifications** tracks Ratspeak's preference separately from your OS permission (**Allow** / **Open Settings** / **Review**).
- **Previews** chooses how much content alerts display (incoming call alerts always show the caller). Switching identities, Auto-lock, removing an active hardware key, or resetting withdraws active alerts on mobile.
- **Android Background battery access** reflects current OS battery-optimization status (**Review** opens Android's system screen). Exempting Ratspeak helps background connectivity but does not guarantee delivery after a force-stop or reboot.

## Privacy and blocking

- **Blocked people:** Review and **Unblock** contacts or network-blocked identities.
- **Hide known spam peers:** Hides unsaved bridge-style IDs from Peers.
- **Protect Activity identities:** Masks names and addresses in Activity until explicitly revealed.
- **Announce Ratspeak features:** Controls whether announces advertise call and LRGP game capabilities (turning it off does not make public announces anonymous).
- **Trusted websites:** Manage domains you marked **Don't ask again** when opening message links; see [Formatting messages](formatting-messages.md#opening-links).

## Storage and reset

- **Clear routes** and **Clear peers** only clear caches — routes and peers repopulate as announces arrive.
- **Delete all messages**, **Delete all contacts**, **Delete messages and contacts**, and **Reset Ratspeak** are permanent on this device.

:::danger[Back up before Reset Ratspeak]
**Reset Ratspeak** deletes all identities, messages, contacts, and settings on this device. Export your identity or confirm your 12-word recovery phrase first; see [Identity, security, and backups](identity-and-backups.md).
:::

## Next steps

- Manage recovery phrases, PINs, YubiKeys, and full backups in [Identity, security, and backups](identity-and-backups.md).
- Configure connections and discovery in [Network and peers](network-and-peers.md).
