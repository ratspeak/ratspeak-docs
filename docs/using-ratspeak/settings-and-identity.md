---
sidebar_label: Settings
description: Overview of the eight Ratspeak Settings sections, plus how Profile differs from Identity and Settings in Ratspeak Core.
---

# Settings

**Settings** in Ratspeak controls messaging behavior, appearance, notifications, privacy, Offline Inbox delivery, and local message storage across eight sections. Host settings, interfaces, Developer mode, cache clearing, and **Reset everything** live in [Ratspeak Core settings](../ratspeak-core/settings.md).

## Settings at a glance

| Section | What it controls |
|---|---|
| **General** | **Profile** shortcut; **Messages** (**Keep trying to send**, **Limit incoming messages to 1 MB**, **Paper messages**, **Message titles**); **Channels** (**Channel hosting** link to Ratspeak Core on desktop); **Starting up** (desktop: **Start at login**, **Start Ratspeak Core automatically**); **Vibration** (mobile); **Window** (**Tray icon** and **Window decorations** on Linux, **Close button** on Windows); **Help** (**Replay the welcome tour**). |
| **Appearance** | **Color mode**, the same 10 themes available in [Ratspeak Core](../ratspeak-core/settings.md), **Text size**, and **Conversations → Background** (**None**, **Polka dots**, **Radio**, or **Ratspeak**). |
| **Notifications** | **Notifications**, iOS **Turn on alerts in Ratspeak Core**, **Previews** (**Name and message**, **Name only**, or **Neither** [default]), **Hide callers**, and, on Android, **Show calls on the lock screen** when Android hasn't allowed it. |
| **Privacy and blocking** | **Auto-announce**, **Announce Ratspeak features**, **Blocked people**, **Hide known spam peers**, and **Trusted websites**. |
| **Network** | Connection status, quick controls, and a link to **Ratspeak Core**. |
| **Offline Inbox** | Mode (**Off**, **Automatic**, or **Manual**), **Prefer Ratspeak inboxes**, **Check now**, **Stamp protection** (**Require stamps** and **Required work**), and a **Host an Offline Inbox** link to [Ratspeak Core hosting](../ratspeak-core/hosting.md); see [Offline Inbox](offline-inbox.md). |
| **Storage** | Delete all messages, delete all contacts, or delete both; links to **Ratspeak Core** for caches (**Clear routes**, **Clear peers**) and **Reset everything**. |
| **About** | Versions for both Ratspeak and Ratspeak Core, **Check for updates** (desktop), and **Policies → Licenses** ([Licenses](../reference/licenses.md)). |

At the bottom of **Settings**, choose **Quit Ratspeak** on desktop (its dialog also offers **Also turn off Ratspeak Core**) or **Shut down** on Android (this turns off Ratspeak Core too).

## Profile vs. Ratspeak Core Identity

- **Profile** (in Ratspeak, via the desktop sidebar, mobile **Menu**, or **Settings → General**) holds your display name, status, and QR contact card.
- **Ratspeak Core → Identity** manages your cryptographic identity, switching identities, 12-word recovery phrase, PIN, Auto-lock, YubiKey hardware keys (desktop), and backups. See [Identity, security, and backups](../ratspeak-core/identity.md).

## General

- **Messages:**
  - **Keep trying to send (on by default):** Queues messages that cannot send immediately and retries for up to 24 hours.
  - **Limit incoming messages to 1 MB (on by default):** Rejects oversized incoming messages and attachments.
  - **Paper messages (off by default):** Adds **Open a paper message** to the **New message** menu; see [Paper messages](messaging-and-contacts.md#paper-messages).
  - **Message titles (off by default):** Adds a **Title** field above the message box (incoming titles always display in bold).
- **Channels:** On desktop, **Channel hosting** opens **Ratspeak Core → Hosting → Channel hub**; see [Ratspeak Core hosting](../ratspeak-core/hosting.md).
- **Starting up** (desktop): Control **Start at login** and **Start Ratspeak Core automatically**.
- **Vibration:** Toggle haptic feedback on mobile.
- **Window:** Configure **Tray icon** and **Window decorations** (Linux) or **Close button** (Windows).
- **Help:** Select **Replay the welcome tour** to run the introductory tour again.

## Notifications

- **Notifications** controls whether Ratspeak displays alerts alongside your OS notification permission.
- **Turn on alerts in Ratspeak Core** (iOS) prompts you to enable alerts in **Ratspeak Core**.
- **Previews** chooses how much content alerts display: **Name and message**, **Name only**, or **Neither** (default).
- **Hide callers** hides caller details on incoming call alerts.
- **Show calls on the lock screen** (Android) appears when Android hasn't allowed calls over the lock screen; **Allow** opens the system setting.

## Privacy and blocking

- **Auto-announce:** Under **Announces**, set how often Ratspeak announces your destination — **Never**, **15 minutes**, **30 minutes**, **1 hour** (default), or **Custom…** (1–48 hours). See [Network and peers](network-and-peers.md).
- **Announce Ratspeak features:** Controls whether announces advertise call and LRGP game capabilities (turning it off does not make public announces anonymous).
- **Blocked people:** Review and unblock contacts or network-blocked identities.
- **Hide known spam peers:** Hides unsaved bridge-style IDs from **Peers**.
- **Trusted websites:** Manage domains you marked **Don't ask again** when opening message links; see [Formatting messages](formatting-messages.md#opening-links).

## Network

**Settings → Network** shows your connection status, quick controls, and a link to **Ratspeak Core**. Adding or editing interfaces, **Relay for other devices**, **Discovery**, and **Private network** live in **Ratspeak Core**; see [Network and peers](network-and-peers.md#transport-mode) and [Ratspeak Core settings](../ratspeak-core/settings.md).

## Storage and reset

- In Ratspeak, you can delete all messages, delete all contacts, or delete both on this device. These actions are permanent.
- Clearing caches (**Clear routes** and **Clear peers**) and **Reset everything** live in **Ratspeak Core**, linked directly from **Settings → Storage**; see [Ratspeak Core settings](../ratspeak-core/settings.md).

:::caution[Back up before Reset everything]
**Reset everything** permanently deletes your local identities, settings, and data on this device. Export your identity or confirm your 12-word recovery phrase first; see [Identity, security, and backups](../ratspeak-core/identity.md).
:::

## Next steps

- Manage recovery phrases, PINs, YubiKeys, and backups in [Identity, security, and backups](../ratspeak-core/identity.md).
- Manage host preferences, Developer mode, and caches in [Ratspeak Core settings](../ratspeak-core/settings.md).
- Configure Offline Inbox delivery and stamp protection in [Offline Inbox](offline-inbox.md).
