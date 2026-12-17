---
sidebar_label: Install & platform setup
description: Download and install Ratspeak Core and Ratspeak on macOS, Windows, Linux, Android, iPhone and iPad, and headless servers, plus data paths and updating.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Install and platform setup

Install **Ratspeak Core** (1.0.0) and **Ratspeak** (2.0.0) together on every computer, phone, or tablet, then follow [Your first session](your-first-session.md).

## Download and requirements

Download official packages from [ratspeak.org/download.html](https://ratspeak.org/download.html), [Ratspeak Core releases](https://github.com/ratspeak/ratspeak-core/releases), and [Ratspeak releases](https://github.com/ratspeak/Ratspeak/releases). Every release includes checksum files. For custom builds, see [Building from source](../reference/building-from-source.md).

| Platform | Minimum OS | Install source |
|---|---|---|
| **macOS** | macOS 13.0+ (both apps) | Separate `.dmg` installers from [download.html#desktop](https://ratspeak.org/download.html#desktop) |
| **Windows** | 64-bit (`x64`) | Separate NSIS `.exe` installers from [download.html#desktop](https://ratspeak.org/download.html#desktop) |
| **Linux** | `x86_64` (and `arm64` `.deb`) | Separate packages from [download.html#desktop](https://ratspeak.org/download.html#desktop) |
| **Android** | Android 9+ / API 28 (both apps) | APKs from [download.html#mobile](https://ratspeak.org/download.html#mobile) or GitHub releases |
| **iPhone and iPad** | iOS 17.0+ (Ratspeak Core); iOS 15.0+ (Ratspeak) | App Store + TestFlight via [download.html#mobile](https://ratspeak.org/download.html#mobile) |

:::note[iPhone and iPad version requirement]
Ratspeak Core requires iOS 17.0 or later, and Ratspeak requires iOS 15.0 or later. Running both apps together requires iOS 17.0 or later.
:::

## Platform installation \{#platform-installation}

<span id="android" />

<Tabs groupId="os">
<TabItem value="macos" label="macOS" default>

Download both `.dmg` files matching your Mac from [ratspeak.org/download.html#desktop](https://ratspeak.org/download.html#desktop):

- **Ratspeak Core:** Apple Silicon (`arm64`) `{CORE_MACOS_ARM_DMG}` or Intel (`x64`) `{CORE_MACOS_X64_DMG}`
- **Ratspeak:** Apple Silicon (`arm64`) `{RATSPEAK_MACOS_ARM_DMG}` or Intel (`x64`) `{RATSPEAK_MACOS_X64_DMG}`
- **Checksums:** `checksums-desktop.txt` (`{CORE_CHECKSUMS_DESKTOP}`) and `checksums-macos.txt` (`{RATSPEAK_CHECKSUMS_MACOS}`)

1. Open each `.dmg` and drag **Ratspeak Core** and **Ratspeak** into **Applications**.
2. Eject both disk images.
3. Open **Ratspeak Core** first from **Applications** or Spotlight, finish setup, then open **Ratspeak**.

If macOS Gatekeeper warns about an unidentified developer, verify the checksum against the official release, open **System Settings → Privacy & Security**, and select **Open Anyway** ([Apple's guide](https://support.apple.com/en-us/102445)).

</TabItem>
<TabItem value="windows" label="Windows">

Download the 64-bit NSIS `.exe` installer for both apps from [ratspeak.org/download.html#desktop](https://ratspeak.org/download.html#desktop):

- **Ratspeak Core:** `{CORE_WINDOWS_X64_EXE}`
- **Ratspeak:** `{RATSPEAK_WINDOWS_X64_EXE}`
- **Checksums:** `checksums-desktop.txt` (`{CORE_CHECKSUMS_DESKTOP}`) and `checksums-windows.txt` (`{RATSPEAK_CHECKSUMS_WINDOWS}`)

1. Run the **Ratspeak Core** `.exe` installer and follow the prompts.
2. Run the **Ratspeak** `.exe` installer and follow the prompts.
3. Open **Ratspeak Core** first, finish setup, then open **Ratspeak**.

If SmartScreen warns about an unrecognized app, verify the download checksum and choose **More info → Run anyway** (if allowed by device policy).

:::note[Windows Bluetooth Peer limit]
On Windows, Bluetooth Peer cannot advertise yet. See [Bluetooth interfaces](../networking/bluetooth-interfaces.md) for the difference between Bluetooth Peer and Bluetooth RNode radios.
:::

</TabItem>
<TabItem value="linux" label="Linux">

Download matching packages for both apps from [ratspeak.org/download.html#desktop](https://ratspeak.org/download.html#desktop):

- **AppImage (`x86_64`):** `{CORE_LINUX_X64_APPIMAGE}` and `{RATSPEAK_LINUX_X64_APPIMAGE}`
- **Debian / Ubuntu (`amd64`):** `{CORE_LINUX_AMD64_DEB}` and `{RATSPEAK_LINUX_AMD64_DEB}`
- **Debian / Ubuntu (`arm64`):** `{CORE_LINUX_ARM64_DEB}` (opt-in build for Ratspeak Core) and `{RATSPEAK_LINUX_ARM64_DEB}`
- **Fedora / RPM (`x86_64`):** `{CORE_LINUX_X64_RPM}` and `{RATSPEAK_LINUX_X64_RPM}`
- **Checksums:** `checksums-desktop.txt` (`{CORE_CHECKSUMS_DESKTOP}`) and `checksums-linux.txt` (`{RATSPEAK_CHECKSUMS_LINUX}`)

Install both packages from the folder containing your downloads (replace the placeholders with your downloaded filenames):

**AppImage (`x86_64`):**

```bash
chmod +x ./<core>.AppImage ./<ratspeak>.AppImage
./<core>.AppImage
```

**Debian / Ubuntu (`amd64` or `arm64`):**

```bash
sudo apt install ./<core>.deb ./<ratspeak>.deb
```

**Fedora / RPM (`x86_64`):**

```bash
sudo dnf install ./<core>.rpm ./<ratspeak>.rpm
```

For USB radios, Ratspeak Core provides udev rules at `src-tauri/resources/linux/70-ratspeak-core.rules` in the [Ratspeak Core repository](https://github.com/ratspeak/ratspeak-core). For AppImage udev rules, FUSE, or Wayland quirks, see [Launching and OS warnings](../reference/troubleshooting.md#launching-and-os-warnings).

Bluetooth Peer on Linux requires BlueZ with GATT server and LE advertising support.

</TabItem>
<TabItem value="android" label="Android">

Android requires Android 9 or later (API 28). Download APKs for both **Ratspeak Core** (`org.ratspeak.core`) and **Ratspeak** (`org.ratspeak.android`) from [ratspeak.org/download.html#mobile](https://ratspeak.org/download.html#mobile) or each app's GitHub releases. Google Play listings come later.

Pick the ABI matching your device (`arm64` for most current phones):

- **Ratspeak Core:** `{CORE_ANDROID_ARM64_APK}`, `{CORE_ANDROID_ARMV7_APK}`, or `{CORE_ANDROID_X64_APK}`
- **Ratspeak:** `{RATSPEAK_ANDROID_ARM64_APK}`, `{RATSPEAK_ANDROID_ARMV7_APK}`, or `{RATSPEAK_ANDROID_X64_APK}`
- **Checksums:** `checksums-android.txt` (`{CORE_CHECKSUMS_ANDROID}` and `{RATSPEAK_CHECKSUMS_ANDROID}`)

1. Install the **Ratspeak Core** APK first. Allow your browser or file manager to install apps if prompted.
2. Install the **Ratspeak** APK. Both APKs must be signed with the same key, which is true for official releases.
3. Open **Ratspeak Core**, allow its foreground service notification (`Ratspeak Core` / `Keeping Ratspeak connected`), and grant Bluetooth or USB permissions as needed.

USB radios require a data-capable USB cable or OTG adapter and Android USB Host support. See [Android](../ratspeak-core/android.md) for details.

</TabItem>
<TabItem value="ios" label="iPhone & iPad">

Install both apps from [ratspeak.org/download.html#mobile](https://ratspeak.org/download.html#mobile):

1. Install **Ratspeak** from the App Store (`{RATSPEAK_IOS_APP_STORE}`).
2. Install Apple's **TestFlight** app, then install **Ratspeak Core** through TestFlight (`{CORE_IOS_TESTFLIGHT}`). Ratspeak Core's App Store listing is currently in review.
3. Open **Ratspeak Core** first. Allow the system VPN setting (`NEPacketTunnelProvider`) when prompted so Ratspeak Core can keep the network running in the background. When setup finishes and Ratspeak is already installed, Ratspeak Core shows **Open Ratspeak**.

iPhone and iPad do not support general USB serial radios. Connect a LoRa radio over **Bluetooth** or a **Wi-Fi** TCP bridge. See [iPhone and iPad](../ratspeak-core/iphone-and-ipad.md) for details.

</TabItem>
</Tabs>

:::note[Separate desktop installers]
Ratspeak Core does not install Ratspeak automatically. If no messenger has connected when desktop setup finishes, Ratspeak Core shows **Ratspeak Core is on** with **Get Ratspeak** (which opens [ratspeak.org/download.html#desktop](https://ratspeak.org/download.html#desktop)) and **Not now**.
:::

:::note[Desktop Wi-Fi RNode builds]
Default desktop builds omit the `rnode-tcp` feature, so the **Wi-Fi** option in **Set up a radio** reports `"RNode TCP unsupported on this build"` unless you build with `rnode-tcp`. Android and iOS builds enable it.
:::

### Servers (headless) \{#servers}

For a server without a window, download the headless `ratspeakd` archive (includes `ratspeakd` and `ratspeakctl`) from [ratspeak.org/download.html#server](https://ratspeak.org/download.html#server):

- **Linux `x86_64`:** `{CORE_SERVER_LINUX_X64}`
- **Linux `arm64`:** `{CORE_SERVER_LINUX_ARM64}`
- **macOS Apple Silicon:** `{CORE_SERVER_MACOS_ARM}`
- **macOS Intel:** `{CORE_SERVER_MACOS_X64}`
- **Windows `x64`:** `{CORE_SERVER_WINDOWS_X64}`
- **Checksums:** `{CORE_CHECKSUMS_HEADLESS}`

See [Headless servers](../ratspeak-core/headless.md) to configure and run `ratspeakd`.

### First-launch security warnings \{#first-launch-security-warnings}

On first run, operating systems may warn about newly downloaded installers or sideloaded APKs (macOS Gatekeeper, Windows SmartScreen, Linux FUSE/AppImage, or Android "Install unknown apps"). Verify your download against the checksum files on [Ratspeak Core releases](https://github.com/ratspeak/ratspeak-core/releases) and [Ratspeak releases](https://github.com/ratspeak/Ratspeak/releases), then see [Launching and OS warnings](../reference/troubleshooting.md#launching-and-os-warnings).

## Microphone permission (voice calls)

Experimental voice calls use [rsLXST](../developers/rslxst.md). Allow microphone access for Ratspeak when prompted, or enable it in your OS privacy settings. See [Voice messages and calls](../using-ratspeak/voice-and-calls.md) and [Troubleshooting](../reference/troubleshooting.md#voice-calls-and-audio).

## Where your data lives \{#where-your-data-lives}

On desktop, your shared profile data (identities, message database, backups, and network configuration inside `.ratspeak/`) lives in the default folder below, or in the directory set by `RATSPEAK_DATA_DIR`:

| Platform | Default profile data folder |
|---|---|
| **macOS** | `~/Library/Application Support/org.ratspeak.desktop` |
| **Windows** | `%APPDATA%\org.ratspeak.desktop` |
| **Linux** | `~/.local/share/org.ratspeak.desktop` |

Ratspeak Core stores its own app preferences separately under `org.ratspeak.core`.

:::warning[Turn off Ratspeak Core before backing up]
Quit Ratspeak and stop Ratspeak Core (**Turn off Ratspeak Core…** / **Close Ratspeak Core** from the menu bar or system tray) before copying `org.ratspeak.desktop`. Never delete the data folder as a routine update or troubleshooting step. See [Identity and backups](../ratspeak-core/identity.md).
:::

## Upgrading from Ratspeak 1.x \{#upgrading-from-ratspeak-1x}

Installing Ratspeak Core 1.0.0 on desktop adopts your existing `org.ratspeak.desktop` folder in place. The upgrade is one-way; Ratspeak 1.x cannot open the updated data. Adoption keeps a 7-day verified copy at `<data root>/.ratspeak/backups/before-2/`.

Back up your identities, 12-word recovery phrases, and `org.ratspeak.desktop` folder before upgrading. Follow the full steps in [Upgrading from Ratspeak 1.x](./upgrading-from-ratspeak-1x.md).

## Updating

Check [ratspeak.org/download.html](https://ratspeak.org/download.html) or each app's GitHub releases for newer versions of both Ratspeak Core and Ratspeak. On iPhone and iPad, update Ratspeak from the App Store and Ratspeak Core from TestFlight while its App Store listing is in review.

Before updating, back up your identity and read the release notes. On desktop, quit Ratspeak and close Ratspeak Core, then install the newer packages over the existing ones without wiping your data folder.

## Next steps

Continue with [Your first session](your-first-session.md).
