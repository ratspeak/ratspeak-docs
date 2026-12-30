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
  - **Start when the phone starts** *(Android, default on)* — starts Ratspeak Core when the phone starts and is unlocked.
  - **Stop on close** *(desktop, default off)* — stops Ratspeak Core when you close the window instead of keeping it running in the background.
- **Background battery access** *(Android)* — opens battery access settings so Android does not stop the background service. See [Android](./android.md).
- **What’s the VPN?** *(iOS)* — explains that the VPN icon means Ratspeak Core is connected to the mesh, and that your browsing and other apps don't go through it. See [iPhone and iPad](./iphone-and-ipad.md).

## Appearance

- **Color mode** — choose **Light**, **Auto**, or **Dark**.
- **Theme** — pick from 10 themes (default **Nord**).
- **Text size** — scale text from **90%** to **150%**.
- **Vibration** *(mobile)* — toggle vibration feedback.
- **Window decorations** *(Linux)* — **Automatic**, **On**, or **Off** for the title bar Ratspeak Core draws. **Automatic** hides it under tiling Wayland compositors.

## Network

Add servers, radios, and peer connections in [Network](./network.md). Global network preferences live here:

- **Relay for other devices** — choose **Automatic**, **On**, or **Off** (default **Off**) to control whether this device forwards Reticulum traffic for other devices. Not available on iOS.
- **Reconnect radios** *(Android, default on)* — reconnects Bluetooth radios on their own.
- **Discovery**
  - **Join automatically** — **Off**, **1 server**, **3 servers**, or **5 servers**. Shown when **Discover servers** is on in Network.
  - **Auto-connect to unknown implementations** — shown when **Join automatically** is on. When off, it joins only Reticulum 1.5.7+ and rsReticulum 1.5.0+ servers.
  - **Accept from** — choose **Anyone** or **Trusted publishers**.
- **Private network** — **Create** or **Import** a network ID, **Share** it as a QR code, or remove it. Only people with it can find servers you host with **Private network** turned on.
- **Links → Link MTU discovery** — toggle automatic MTU discovery on Reticulum links.

## Privacy

- **Lock** — set, change, or turn off the [passcode](./identity.md#passcode) for Ratspeak and Ratspeak Core, choose **Auto-lock**, or **Lock now**.
- **Keep the key in iCloud Keychain** *(iPhone and iPad)* — lets a new device restored from a backup open your data. When off, it needs your recovery phrase.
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

- **Developer mode** — shows advanced settings: **Reticulum on this device**, **Answer reachability checks** under Privacy, advanced radio and interface options, and **Stamp tolerance** in Offline Inbox hosting (also called a propagation node; see [Hosting](./hosting.md)).
- **Diagnostic log** *(desktop)* — records what Ratspeak and Ratspeak Core do in private files on this device, leaving out message text and keys. Choose **View** to read it.
- **Reticulum on this device** *(shown when Developer mode is on)* — choose whether **Ratspeak Core** or **Another app** provides the Reticulum instance on this device. See [Shared instances and network topologies](../networking/shared-instances-and-topologies.md).
- **Share with local apps** — shares this Reticulum instance with other local apps on the device. Not available on iPhone and iPad.
- **Copy access…** *(shown when Share with local apps is on)* — copies the access configuration, including the control key of this device's local Reticulum service, so another local app can connect.

:::warning[Never share copied access data publicly]
**Copy access…** copies an admin credential: an app that has it can read this device's network state, drop its paths, and block identities. Copy it only to apps you trust, and never paste it into issue reports or logs.
:::

## About

Shows the version, **Check for updates** on computers, and **Policies → Licenses** (see [Licenses](../reference/licenses.md)).

## Turning off Ratspeak Core

Select **Turn off Ratspeak Core** at the bottom of **Settings** to stop the network for every app. On desktop this also closes Ratspeak Core (it reads **Close Ratspeak Core** when the network is already off). On Android it stops the background service.

On iPhone and iPad, **Turn off Ratspeak Core** is hidden — stop Ratspeak Core using the iOS VPN toggle instead (see [Turning the VPN off](./iphone-and-ipad.md#turning-the-vpn-off)).

## Next steps

- Manage interfaces and devices in [Network](./network.md).
- Configure servers, Offline Inbox, and Phone access in [Hosting](./hosting.md).
- Inspect live host events in [Activity](./activity.md).
