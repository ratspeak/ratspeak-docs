---
sidebar_label: Upgrading from 1.x
description: Back up your data and upgrade a Ratspeak 1.x desktop installation to Ratspeak Core 1.0 and Ratspeak 2.0.
---

# Upgrading from Ratspeak 1.x

On desktop (macOS, Windows, and Linux), installing **Ratspeak Core** (1.0.0) adopts your existing Ratspeak 1.x data folder (`org.ratspeak.desktop`) in place. Install **Ratspeak** (2.0.0) beside it to message using your migrated data.

:::warning[This upgrade is one-way]
Once Ratspeak Core adopts your `org.ratspeak.desktop` folder, Ratspeak 1.x cannot open the updated data. Back up your identities and data folder before you start.
:::

## Before you upgrade

1. **Write down your 12-word recovery phrases** for every recoverable identity and store them offline. A recovery phrase restores your identity and LXMF address only — not messages, contacts, or settings.
2. **Export each software identity** from Ratspeak 1.x using **Identity → Export… → Ratspeak backup**. (After upgrading, the same export option lives in **Ratspeak Core → Identity → Export… → Ratspeak backup**.)
3. **Quit Ratspeak 1.x completely.** Closing the window may leave background processes or database files open.
4. **Copy the entire `org.ratspeak.desktop` folder** to a safe location (or copy the directory set by `RATSPEAK_DATA_DIR` if you use a custom path):

| Platform | Default `org.ratspeak.desktop` folder |
|---|---|
| **macOS** | `~/Library/Application Support/org.ratspeak.desktop` |
| **Windows** | `%APPDATA%\org.ratspeak.desktop` |
| **Linux** | `~/.local/share/org.ratspeak.desktop` |

Store the folder copy on encrypted storage. It contains your message database as well as your identities.

## Upgrade on desktop

1. Confirm Ratspeak 1.x is completely quit.
2. Download and install **Ratspeak Core** (1.0.0) from [ratspeak.org/download.html#desktop](https://ratspeak.org/download.html#desktop). See [Install and platform setup](./install-and-platform-setup.md) for package names and checksums.
3. Open **Ratspeak Core**. It adopts your existing `org.ratspeak.desktop` folder in place (`ratspeakd --adopt`).
4. Download and install **Ratspeak** (2.0.0) from [ratspeak.org/download.html#desktop](https://ratspeak.org/download.html#desktop). If no messenger has connected when desktop setup finishes, Ratspeak Core shows **Ratspeak Core is on** with **Get Ratspeak** (which opens the download page) and **Not now**.
5. Open **Ratspeak** while Ratspeak Core is running, and verify that your identities, contacts, and message history are present.

## What changes in your data

- **Same profile folder:** Shared profile data stays in `org.ratspeak.desktop` (or `RATSPEAK_DATA_DIR`).
- **7-day safety copy:** Adoption (`ratspeakd --adopt`) writes a verified copy to `<data root>/.ratspeak/backups/before-2/` and keeps it for 7 days.
- **Core app preferences:** Ratspeak Core stores its own app preferences separately under `org.ratspeak.core`.
- **Where controls live:** Ratspeak Core now owns your database, identities, connections, backups, and hosting. Ratspeak is the messenger.

## Returning to Ratspeak 1.x

If you need to revert to Ratspeak 1.x after upgrading:

1. Quit Ratspeak and stop Ratspeak Core completely using **Turn off Ratspeak Core…** / **Close Ratspeak Core** from the menu bar or system tray.
2. Move the updated `org.ratspeak.desktop` folder aside instead of deleting it.
3. Restore the `org.ratspeak.desktop` backup copy you made before upgrading. If you do not have one, check `<data root>/.ratspeak/backups/before-2/` inside the 7-day retention window for the verified pre-adoption copy.
4. Reinstall and open Ratspeak 1.x.

## Android, iPhone, and iPad

On mobile, install both **Ratspeak Core** and **Ratspeak** using [Android](../ratspeak-core/android.md) or [iPhone and iPad](../ratspeak-core/iphone-and-ipad.md). Always keep your 12-word recovery phrase backed up before updating.

## Next steps

- Tour the five sections of Ratspeak Core in [Ratspeak Core overview](../ratspeak-core/overview.md).
- Manage exports, recovery phrases, and **PIN** protection in [Identity and backups](../ratspeak-core/identity.md).
- Check your connections in [Network](../ratspeak-core/network.md).
