---
sidebar_label: Android
description: Install Ratspeak Core and Ratspeak side by side on Android, keep the background service running, connect radios, and review hosting limits.
---

# Android

Install **both** apps side by side on Android (Android 9+ / API 28): **Ratspeak Core** runs your Reticulum network and identities in the background, and **Ratspeak** is the messenger.

## Install both apps

Install both apps from Google Play, linked from the [mobile downloads page](https://ratspeak.org/download.html#mobile), or as APKs from each app's GitHub releases:

- **Ratspeak Core** (`org.ratspeak.core`)
- **Ratspeak** (`org.ratspeak.android`)

:::note[Matching signing keys]
Both APKs must be signed with the same key so they can connect. Official releases always share the same signing key. If you build from source, sign both apps with the same key (see [Building from source](../reference/building-from-source.md)).
:::

## Background operation

Ratspeak Core runs a persistent foreground service with the notification `Ratspeak Core` / `Keeping Ratspeak connected`.

To keep Android from stopping the service:

1. Open **Settings → Network service** in Ratspeak Core.
2. Keep **Start when the phone starts** on (it is on by default).
3. Next to **Background battery access**, select **Review** and allow unrestricted background use (exact wording depends on your device).

To stop the host cleanly, select **Turn off Ratspeak Core** at the bottom of **Settings**.

## Radios and nearby devices

Android supports:

- **USB-C OTG** — connect a USB RNode radio and approve the per-device permission prompt.
- **Bluetooth Low Energy (BLE)** — connect one BLE RNode at a time.
- **Wi-Fi** TCP bridge — connect to a networked RNode or bridge over TCP.
- **Local Network** — reach peers on the same local network.
- **Bluetooth Peer** — communicate directly with nearby peers over Bluetooth.

**Settings → Network → Reconnect radios** (on by default) reconnects Bluetooth radios on their own. See [Network](./network.md) for setup details.

## Hosting on Android

Android supports **Servers**, **Offline Inbox** (also called a propagation node), and **Relay for other devices**. **Channel hub** hosting and **Phone access** are desktop-only.

Verify your battery and network limits before hosting a server or Offline Inbox on a phone. See [Hosting](./hosting.md).

## Next steps

- See [Troubleshooting](../reference/troubleshooting.md) for Android and Bluetooth troubleshooting.
- Configure host options in [Settings](./settings.md) and manage identities in [Identity, security, and backups](./identity.md).
