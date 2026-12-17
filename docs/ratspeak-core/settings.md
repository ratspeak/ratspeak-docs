---
sidebar_label: Settings
description: Configure Ratspeak Core startup, appearance, networking, privacy, storage, developer options, and shutdown behavior.
---

# Settings

Open **Settings** in Ratspeak Core to configure the background host, appearance, network behavior, privacy, storage, and developer tools.

Messenger-side options such as **Auto-announce** and **Stamp protection → Require stamps** (inbound message stamps) live in [Ratspeak's Settings](../using-ratspeak/settings-and-identity.md), not in Ratspeak Core.

## Network service

- **Connected apps** — lists apps currently connected to Ratspeak Core.
- **Startup**
  - **Start at login** *(desktop, default on)* — starts Ratspeak Core automatically when you sign in to your computer.
  - **Start when the phone starts** *(Android)* — starts Ratspeak Core automatically when Android boots.
  - **Stop on close** *(desktop, default off)* — stops Ratspeak Core when you close the window instead of keeping it running in the background.
- **Background battery access** *(Android)* — opens battery access settings so Android does not stop the background service. See [Android](./android.md).
- **What’s the VPN?** *(iOS)* — explains why Ratspeak Core uses an iOS VPN profile for background networking. See [iPhone and iPad](./iphone-and-ipad.md).

## Appearance

- **Color mode** — choose **Light**, **Auto**, or **Dark**.
- **Themes** — pick from 10 themes (default **Nord**).
- **Text size** — scale text from **90%** to **150%**.
- **Vibration** *(mobile)* — toggle vibration feedback.
- **Window decorations** *(Linux)* — toggle system window borders and title bars.

## Network

Add servers, radios, and peer connections in [Network](./network.md). Global network preferences live here:

- **Relay for other devices** — choose **Automatic**, **On**, or **Off** (default **Off**) to control whether this device forwards Reticulum traffic for other devices. Not available on iOS.
- **Reconnect radios** *(Android)* — helps reconnect radios automatically.
- **Discovery**
  - **Join automatically** — choose **Off**, **1**, **3**, or **5**.
  - **Auto-connect unknown** — allow automatic connections to unknown discovered interfaces.
  - **Accept from** — choose **Anyone** or **Trusted publishers**.
- **Private network** — configure private Reticulum network access.
- **Links → Link MTU discovery** — toggle automatic MTU discovery on Reticulum links.

## Privacy

- **Protect Activity identities** *(default on)* — masks and protects identities displayed in [Activity](./activity.md).
- **Shared block lists** *(default off)* — fetches shared block lists hourly.

## Storage

- **Clear routes** — clears cached routing paths.
- **Clear peers** — clears cached peer entries.
- **Reset everything** — permanently deletes all identities, messages, contacts, and settings on this device.

:::caution[Back up before resetting]
**Reset everything** deletes all identities, messages, contacts, and settings and cannot be undone. Back up your 12-word recovery phrase, `.rsi` export, or full `.ratspeak` folder first. See [Identity, security, and backups](./identity.md#backing-up-and-migrating).
:::

## Developer

- **Developer mode** — reveals **Stamp tolerance** in Offline Inbox hosting (also called a propagation node; see [Hosting](./hosting.md)) and **Reticulum on this device**.
- **Diagnostic log** — enables diagnostic logging for troubleshooting.
- **Reticulum on this device** *(shown when Developer mode is on)* — choose whether **Ratspeak Core** or **Another app** provides the Reticulum instance on this device. See [Shared instances and network topologies](../networking/shared-instances-and-topologies.md).
- **Share with local apps** — shares this Reticulum instance with other local apps on the device.
- **Copy access…** — copies administrative control key/JSON credentials for the host.

:::warning[Never share copied access data publicly]
**Copy access…** exports administrative control credentials for your Ratspeak Core host. Never share it publicly or paste it into issue reports or logs.
:::

## About

Shows version information, **Check for updates**, and **Policies → Licenses** (see [Licenses](../reference/licenses.md)).

## Turning off Ratspeak Core

Select **Turn off Ratspeak Core** at the bottom of **Settings** to stop the host cleanly. This action appears on desktop and Android only.

On iPhone and iPad, **Turn off Ratspeak Core** is hidden — stop Ratspeak Core using the iOS VPN toggle instead (see [Turning the VPN off](./iphone-and-ipad.md#turning-the-vpn-off)).

## Next steps

- Manage interfaces and devices in [Network](./network.md).
- Configure servers, Offline Inbox, and Phone access in [Hosting](./hosting.md).
- Inspect live host events in [Activity](./activity.md).
