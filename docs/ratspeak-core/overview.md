---
sidebar_label: Overview
description: What Ratspeak Core does, how it pairs with Ratspeak, its five sections, desktop menu bar and tray controls, and offline behavior.
---

# Ratspeak Core overview

**Ratspeak Core** (1.0.0) is the network app and host (`ratspeakd`) that runs beside **Ratspeak** (2.0.0). Install both apps on every computer, phone, or tablet. Source code and releases live at [github.com/ratspeak/ratspeak-core](https://github.com/ratspeak/ratspeak-core).

## How the two apps work together

| App | What it owns |
|---|---|
| **Ratspeak Core** (1.0.0) | Your local database, identities, network connections (internet, local Wi-Fi, Bluetooth, and LoRa radios), backups, and hosting (`ratspeakd`). |
| **Ratspeak** (2.0.0) | The messenger: end-to-end encrypted direct messages (photos, files, and replies), Offline Inbox delivery, Channels, experimental voice calls and voice messages, games (Chess, Tic-Tac-Toe, and Four in a Row), and themes. |

You can close Ratspeak while leaving Ratspeak Core running in the background so your device stays connected and reachable.

## The five sections

Ratspeak Core organizes its window into five top-level sections, in this order:

1. **[Network](./network.md)** — Turn on and manage connections (**Internet**, **Bluetooth Peer**, **Local Network**, and **Radio**), send announces, inspect traffic and active peers, discover servers, and (on iPhone and iPad) manage **Your devices**.
2. **[Hosting](./hosting.md)** — Run a server (TCP, or Backbone on desktop), a **Channel hub** (desktop only), an **Offline Inbox** (also called a propagation node), and **Phone access** (desktop only). iPhone and iPad can't host servers or an Offline Inbox.
3. **[Activity](./activity.md)** — View network and service activity.
4. **[Identity](./identity.md)** — Create, restore, switch, and back up identities; manage 12-word recovery phrases, **PIN** protection, and desktop hardware keys; use **Share address** to share your address as text. (For a QR contact card, open **Profile** in Ratspeak.)
5. **[Settings](./settings.md)** — Configure **Network** options (relaying, discovery, private network, and link MTU discovery), app preferences, and **Developer** options.

## Where Ratspeak Core runs

| Platform | How it runs | Guide |
|---|---|---|
| **macOS (13.0+)** | Desktop app and menu bar icon; starts at login by default | [Install and platform setup](../getting-started/install-and-platform-setup.md) |
| **Windows (64-bit) and Linux** | Desktop app and system tray icon; starts at login by default | [Install and platform setup](../getting-started/install-and-platform-setup.md) |
| **Android (9+ / API 28)** | Separate app (`org.ratspeak.core`) beside Ratspeak (`org.ratspeak.android`); runs a foreground service (`Ratspeak Core` / `Keeping Ratspeak connected`) | [Android](./android.md) |
| **iPhone and iPad (iOS 17.0+)** | Separate app using the system VPN setting (`NEPacketTunnelProvider`) to stay running in the background | [iPhone and iPad](./iphone-and-ipad.md) |
| **Servers (headless)** | `ratspeakd` and `ratspeakctl` with no graphical window | [Headless servers](./headless.md) |

## Desktop menu bar and system tray

On desktop, Ratspeak Core starts at login by default and stays in the macOS menu bar or the Windows and Linux system tray. Opening the icon displays:

- A **status line** showing the network's state (for example **Online**, **Connecting…**, or **Network is off**)
- **Open Ratspeak Core**
- **Turn on Ratspeak Core** (shown when Ratspeak Core is off)
- **Settings…**
- **New Interface** submenu
- **Turn off Ratspeak Core…** / **Close Ratspeak Core**

Before copying your desktop profile folder for a manual backup, stop Ratspeak Core completely from this menu and quit Ratspeak. See [Where your data lives](../getting-started/install-and-platform-setup.md#where-your-data-lives).

## When Ratspeak Core is off

If Ratspeak Core is off, Ratspeak cannot send or receive live traffic.

When your active identity has no **PIN** or hardware-key lock, uses a compatible schema, and has the agreement accepted, you can still open Ratspeak with **Continue anyway** to read saved messages:

- Ratspeak displays: `Ratspeak Core is off. Messages you send wait until it’s on.`
- Messages you send wait with the status `Waiting for Ratspeak Core`.
- Channels display: `Turn on Ratspeak Core to chat in channels.`
- Calls display: **Turn on Ratspeak Core to call**.

Turn Ratspeak Core back on to resume live connections and send queued messages.

## Next steps

- Connect your first interface in [Network](./network.md).
- Set up servers, a channel hub, an Offline Inbox, or Phone access in [Hosting](./hosting.md).
- Protect your identity with a **PIN** and make backups in [Identity](./identity.md).
