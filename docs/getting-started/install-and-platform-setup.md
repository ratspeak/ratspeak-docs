---
sidebar_label: Install & platform setup
description: Download and install Ratspeak on macOS, Linux, Windows, Android, and iOS, plus data locations and updating.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Install and platform setup

Install Ratspeak for your platform, then follow [Your first session](your-first-session.md) to create an identity and add a connection. Ratspeak bundles its Rust networking runtime — you do **not** need a separate Reticulum daemon or Python install.

## Download

Get official packages from [ratspeak.org/download.html](https://ratspeak.org/download.html) or the [Ratspeak GitHub releases](https://github.com/ratspeak/Ratspeak/releases). Checksums and release notes are attached to each release. For custom builds, see [Building from source](../reference/building-from-source.md).

## Platform installation

<span id="android" />

<Tabs groupId="os">
<TabItem value="macos" label="macOS" default>

1. Download the `.dmg` for **Apple Silicon** (`arm64`) or **Intel** (`x64`).
2. Open it and drag **Ratspeak.app** into **Applications**.
3. Eject the disk image and open Ratspeak from Applications or Spotlight.

If macOS Gatekeeper warns about an unidentified developer, verify you downloaded from the official release, open **System Settings → Privacy & Security**, and select **Open Anyway** ([Apple's guide](https://support.apple.com/en-us/102445)).

</TabItem>
<TabItem value="linux" label="Linux">

Releases provide an `x86_64` AppImage, `x86_64` RPM, and `amd64` / `arm64` Debian packages. Run in the folder containing your download (substitute the exact filename if multiple match):

**AppImage (`x86_64`):**

```bash
chmod +x ./Ratspeak-*-linux-x86_64.AppImage
./Ratspeak-*-linux-x86_64.AppImage
```

**Debian / Ubuntu (`amd64` or `arm64`):**

```bash
sudo apt install ./Ratspeak-*-linux-amd64.deb
```

**Fedora / RPM (`x86_64`):**

```bash
sudo dnf install ./Ratspeak-*-linux-x86_64.rpm
```

`.deb` and `.rpm` packages add an application-menu entry and install the USB radio udev rule (`/usr/lib/udev/rules.d/70-ratspeak.rules`). For AppImage udev rules, FUSE, or Wayland quirks, see [Troubleshooting](../reference/troubleshooting.md#launching-and-os-warnings).

</TabItem>
<TabItem value="windows" label="Windows">

Download the Windows `x64` `.exe` or `.msi` installer and follow the prompts. If SmartScreen warns about an unrecognized app, verify the download source and choose **More info → Run anyway** (if allowed by device policy).

:::note[Windows Bluetooth Peer limit]
The public `.exe` and `.msi` builds do not provide Bluetooth Peer peripheral advertising. See [Bluetooth interfaces](../networking/bluetooth-interfaces.md) for the difference between Bluetooth Peer and Bluetooth RNode radios.
:::

</TabItem>
<TabItem value="android" label="Android">

1. Download the APK matching your device (`arm64` for most current phones; `armv7` and `x86_64` are also published).
2. Open the APK and allow your browser or file manager to install apps if prompted.
3. Tap **Install**, then open Ratspeak and grant Bluetooth, microphone, or USB permissions as needed.

USB radios require a data-capable USB cable/OTG adapter and Android USB Host support.

</TabItem>
<TabItem value="ios" label="iOS & iPadOS">

1. Install Apple's **TestFlight** app, then open the [Ratspeak public beta invitation](https://testflight.apple.com/join/AzzW4Jg6).
2. Install and update through TestFlight (beta builds expire periodically; check TestFlight for updates).
3. Allow **Local Network** for LAN discovery, plus Bluetooth or microphone permissions when prompted.

iOS does not expose general USB serial radio access — connect a LoRa radio over **Bluetooth** (BLE RNode) or **Wi-Fi** (RNode TCP bridge). Keep Ratspeak in the foreground while testing your first connection.

</TabItem>
</Tabs>

### First-launch security warnings \{#first-launch-security-warnings}

On first run, operating systems may warn about newly downloaded binaries or sideloaded mobile builds (macOS Gatekeeper, Windows SmartScreen, Linux FUSE/AppImage, or Android "Install unknown apps"). Verify your download checksum against [Ratspeak GitHub releases](https://github.com/ratspeak/Ratspeak/releases), then see [Launching and OS warnings](../reference/troubleshooting.md#launching-and-os-warnings) for platform-specific steps.

## Microphone permission (voice calls)

Experimental voice calls use [rsLXST](../developers/rslxst.md). Allow microphone access when prompted, or enable it in your OS privacy settings. See [Voice messages and calls](../using-ratspeak/voice-and-calls.md) and [Troubleshooting](../reference/troubleshooting.md#voice-calls-and-audio).

## Where your data lives

| Platform | Default `.ratspeak` data folder |
|---|---|
| **macOS** | `~/Library/Application Support/org.ratspeak.desktop/.ratspeak/` |
| **Linux** | `~/.local/share/org.ratspeak.desktop/.ratspeak/` |
| **Windows** | `%APPDATA%\org.ratspeak.desktop\.ratspeak\` |

This folder holds your identities, SQLite message database, and per-identity Reticulum config (`identities/<identity-hash>/reticulum/config`, separate from standalone `~/.rsReticulum/` and `~/.reticulum/`). App shared-instance ports default to `37430`/`37431` (standalone uses `37428`/`37429`); `RATSPEAK_RNS_CONFIG_DIR` overrides the config path across identities.

:::warning[Quit completely before backing up]
Use **Settings → Shut down** or the app/tray **Quit** command before copying `.ratspeak`. Never delete the data folder as a routine update or troubleshooting step. See [Identity, security, and backups](../using-ratspeak/identity-and-backups.md).
:::

## Updating

Open **Settings → About → Check for updates** to check GitHub for a newer release (**Open TestFlight** on iOS). Back up your identity, read the release notes, quit Ratspeak completely, and install the newer package over the existing one — do not uninstall and wipe data.

## Next steps

Continue with [Your first session](your-first-session.md).
