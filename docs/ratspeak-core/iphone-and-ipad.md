---
sidebar_label: iPhone & iPad
description: Install Ratspeak Core and Ratspeak on iPhone and iPad, understand the VPN and memory limits, pair with a computer, and enable alerts.
---

# iPhone and iPad

Install **both** apps on your iPhone or iPad: **Ratspeak Core** runs your Reticulum network, identities, and background alerts, and **Ratspeak** is the messenger.

## Install both apps

Install both apps from Apple's TestFlight, linked from the [mobile downloads page](https://ratspeak.org/download.html#mobile):

- **Ratspeak Core** (iOS 17.0+)
- **Ratspeak** (iOS 15.0+), listed as **Ratspeak: Messenger**

## Why iOS asks for a VPN

Ratspeak Core runs inside an iOS `NEPacketTunnelProvider` so iOS lets it keep the network running in the background while Ratspeak is closed.

It handles only private mesh and paired-computer traffic — not your general internet browsing. Read the [VPN privacy details](https://ratspeak.org/privacy.html#vpn) or open **Settings → Network service → What’s the VPN?** inside Ratspeak Core.

## Turning the VPN off \{#turning-the-vpn-off}

If you turn the VPN off in iOS Settings, iOS treats it as a real off and Ratspeak Core records it as user-stopped for the **current boot**.

Reopening Ratspeak Core alone leaves it off until you tap **Turn on** inside Ratspeak Core, or restart your iPhone or iPad and open Ratspeak Core.

On iOS, Ratspeak Core hides **Turn off Ratspeak Core** in Settings. Use the iOS VPN toggle to stop it instead.

:::note[Only one personal VPN at a time]
iOS allows only one active personal VPN tunnel at a time. If another VPN takes the slot, Ratspeak Core shows **Another VPN is on** with `Turning on Ratspeak Core turns it off.` Tap **Turn on** to take the slot back.
:::

## Memory limit and platform differences

iOS enforces roughly a **50 MiB** memory limit on `NEPacketTunnelProvider` extensions and restricts hardware access. On iOS, Ratspeak Core differs from desktop as follows:

- **Radios:** There is no general USB serial access. Connect RNode radios over **Bluetooth** or **Wi-Fi** (enter the radio's address).
- **Activity:** **Activity** is **off** by default on iOS, and **High** detail is not available (see [Activity](./activity.md)).
- **Unavailable features:** Ratspeak Core on iPhone and iPad cannot host **Servers**, **Offline Inbox** (also called a propagation node), **Relay for other devices** (transport), **Channel hub** (desktop-only), **Phone access** (desktop-only), or shared local instances. Image re-encoding and firmware transfers are also disabled.

## Pairing with a computer \{#your-devices}

Pair your iPhone or iPad with a desktop Ratspeak Core or a headless `ratspeakd` host:

1. On the computer, open **Hosting → Phone access** in Ratspeak Core (see [Hosting](./hosting.md)), or run `ratspeakctl pair` on a headless host (see [Headless host and CLI](./headless.md#pairing-an-iphone-or-ipad)).
2. On your iPhone or iPad, open **Network → Your devices → Computers → Add a device** in Ratspeak Core and scan the QR code.
3. Approve the pairing request on your computer.

## Notifications

Ratspeak Core posts Ratspeak's background message and call alerts on iOS. Turn them on via **Ratspeak → Settings → Notifications → Turn on alerts in Ratspeak Core**.

## Next steps

- See [Troubleshooting](../reference/troubleshooting.md) for VPN and connection troubleshooting.
- Manage connections in [Network](./network.md) and identities in [Identity, security, and backups](./identity.md).
