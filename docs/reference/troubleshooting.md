---
sidebar_label: Troubleshooting
description: Troubleshooting guide for Ratspeak Core, Ratspeak, desktop, mobile, radios, Bluetooth, voice calls, database locks, and handhelds.
---

# Troubleshooting

These checks cover **Ratspeak Core 1.0.0+** and **Ratspeak 2.0.0+**. Note both app versions and your OS before applying workarounds.

## Quick symptom router

| What's going wrong? | Jump to |
|---|---|
| Ratspeak says Ratspeak Core is off, missing, or needs setup | [Ratspeak Core](#ratspeak-core) |
| iPhone or iPad VPN was switched off, or another VPN is on | [Ratspeak Core](#ratspeak-core) |
| Version mismatch, Android apps can't see each other, or RNode TCP error | [Ratspeak Core](#ratspeak-core) |
| Upgrading from Ratspeak 1.x failed or need the pre-upgrade copy | [Ratspeak Core](#ratspeak-core) |
| Won't open, Gatekeeper/SmartScreen, blank Linux window, double title bar, tray icon | [Launching & OS warnings](#launching-and-os-warnings) |
| No peers showing, can't reach public server, Bluetooth Peer sees nothing | [Connecting & peers](#connecting-and-peers) |
| USB or Bluetooth RNode not detected or stuck initializing | [Radios & Bluetooth](#radios-and-bluetooth) |
| Messages stuck/failing, path not found, slow LoRa, service unavailable | [Messaging & delivery](#messaging-and-delivery) |
| No Call button, mic denied, calls don't ring, connected with no audio | [Voice calls & audio](#voice-calls-and-audio) |
| Lost identity, "Ratspeak is already open", newer profile version, database locked | [Identity & database](#identity-and-database) |
| T-Deck, T-Pager, Cardputer Adv, ThinkNode M9 issues | [Ratspeak Handheld](#ratspeak-handheld) |
| Need logs to file a bug report | [Collecting diagnostic logs](#still-stuck) |

---

## Ratspeak Core \{#ratspeak-core}

### Ratspeak says Ratspeak Core is off
If Ratspeak shows `Ratspeak Core isn't running` or `Ratspeak Core is off` (`Messages you send wait until it’s on.`), start Ratspeak Core using one of these methods:
- Open the menu bar or system tray icon and choose **Turn on Ratspeak Core**.
- Open the **Ratspeak Core** app.
- On headless machines, start `ratspeakd` (see [Headless setup](../ratspeak-core/headless.md)).

To read saved messages while Ratspeak Core stays off, select **Continue anyway**. This is available only when the active identity has no PIN or hardware key lock, the database schema is compatible, and the Ratspeak Core agreement is accepted. Identities protected by a PIN or hardware key stay locked until Ratspeak Core is on. While Ratspeak Core is off, new messages wait with the status `Waiting for Ratspeak Core`, Channels shows `Turn on Ratspeak Core to chat in channels.`, and Calls shows **Turn on Ratspeak Core to call**.

### Ratspeak says it needs Ratspeak Core
If you see `Ratspeak needs Ratspeak Core`, `Ratspeak now uses Ratspeak Core`, `Get Ratspeak Core to start`, `Get Ratspeak Core first`, `Finish setting up Ratspeak Core`, `Open Ratspeak Core to finish setting it up`, or `Ratspeak Core was deleted`:
1. Install both **Ratspeak Core** and **Ratspeak** from [ratspeak.org/download.html](https://ratspeak.org/download.html).
2. Open **Ratspeak Core** first and finish setup (accept its agreement and create or restore an identity).
3. Return to **Ratspeak**.

If you see `Ratspeak Core couldn’t start`, check [Launching and OS warnings](#launching-and-os-warnings), reinstall **Ratspeak Core**, and capture logs under [Collecting diagnostic logs](#still-stuck) if it keeps failing.

### iPhone or iPad VPN was switched off, or another VPN is on
If you switch the Ratspeak Core VPN off in iOS Settings, iOS and Ratspeak Core treat it as stopped by you for the **current boot**. Reopening Ratspeak Core leaves it off until you tap **Turn on** inside Ratspeak Core (or restart your iPhone or iPad and open Ratspeak Core).

If you see `Another VPN is on` (`Turning on Ratspeak Core turns it off.`), another VPN currently holds iOS's single active VPN slot. Turning on Ratspeak Core replaces that VPN. See [iPhone and iPad](../ratspeak-core/iphone-and-ipad.md).

### Phone running without Ratspeak Core (limited mode)
If you opened Ratspeak on Android, iPhone, or iPad without Ratspeak Core installed, it runs in a limited mode: internet only, only while the app is open, with no radios, no nearby-device connections, and no backups or recovery phrase. Install **Ratspeak Core** to move your data over — Android shows `Moving your data to Ratspeak Core`, and iPhone and iPad show `Move to Ratspeak Core`.

### Version mismatch
If you see `Ratspeak Core needs an update`, `Ratspeak needs an update`, or `Ratspeak and Ratspeak Core need updates`, update the app named in the message (or both) to the latest release. Within API 1.x, compatibility covers the current minor version and one minor version behind (`N-1`).

### Android: apps can't see each other (signing key)
**Ratspeak Core** and **Ratspeak** must be signed with the same Android signing key to connect to each other. Do not mix official release APKs with self-signed or third-party APKs. Back up your identity if needed, uninstall the mismatched build, and install both APKs from the same source.

### Desktop: RNode over Wi-Fi says "RNode TCP unsupported on this build"
Default desktop builds omit the `rnode-tcp` feature (Android and iOS builds enable it). On desktop, connect your RNode over USB or Bluetooth, or build `ratspeak-host` with the `rnode-tcp` feature enabled (see [Building from source](building-from-source.md)).

### Upgrading from Ratspeak 1.x fails or you need the pre-upgrade copy
Upgrading a Ratspeak 1.x profile runs one-way in place through **Ratspeak Core** (or `ratspeakd --adopt`) and keeps a 7-day verified copy at `<data root>/.ratspeak/backups/before-2/` (where `<data root>` is `~/Library/Application Support/org.ratspeak.desktop` on macOS, `%APPDATA%\org.ratspeak.desktop` on Windows, `~/.local/share/org.ratspeak.desktop` on Linux, or `RATSPEAK_DATA_DIR`). Follow [Upgrading from Ratspeak 1.x](../getting-started/upgrading-from-ratspeak-1x.md) if the upgrade fails or before restoring that copy.

---

## Launching and OS warnings \{#launching-and-os-warnings}
### macOS says "unidentified developer" on first launch
Verify the download came from [Ratspeak Core releases](https://github.com/ratspeak/ratspeak-core/releases) or [Ratspeak releases](https://github.com/ratspeak/Ratspeak/releases) and check its checksum. After trying to open it, go to **System Settings → Privacy & Security → Open Anyway** ([Apple's guide](https://support.apple.com/en-us/102445)).

### Windows SmartScreen blocks the installer
Verify the `-windows-x64-setup.exe` installer checksum against the official release, then choose **More info → Run anyway** if permitted by device policy.

### Linux AppImage won't run
Make the downloaded `.AppImage` executable (`chmod +x <file>.AppImage`) for both Ratspeak Core and Ratspeak, and ensure FUSE 3 (`fuse3`, providing `fusermount3`) is installed (`sudo apt install fuse3`, `sudo dnf install fuse3`, or `sudo pacman -S fuse3`). Where FUSE is unavailable (containers), pass `--appimage-extract-and-run` (or set `APPIMAGE_EXTRACT_AND_RUN=1`).

### Gray, blank, or missing window on Linux
Use current releases of **Ratspeak Core** and **Ratspeak** (historically, native Wayland AppImage support was added in 1.0.40+). Run the renderer diagnostic first:

```bash
ratspeak-core --webview-diag
ratspeak --webview-diag
```

To test whether the older-WebKitGTK DMA-BUF workaround is involved, launch once with `RATSPEAK_DISABLE_WEBKIT_DMABUF_WORKAROUND=1`, or test under X11 with `GDK_BACKEND=x11`. On NixOS, build and package with native libraries rather than running a `.deb`.

### Two title bars under Sway, Hyprland, or niri
Adjust **Window decorations** (**Automatic**, **On**, or **Off**) and restart the app:
- **Ratspeak Core:** **Settings → Appearance → Window decorations**
- **Ratspeak:** **Settings → General → Window → Window decorations**

### Closing the Linux window quits the app
In **Ratspeak Core**, closing the window hides it to the tray when **Settings → Network service → Stop on close** is off and your desktop provides a tray (GNOME requires an AppIndicator extension). In **Ratspeak**, check **Settings → General → Window → Tray icon**. Closing **Ratspeak** does not stop **Ratspeak Core**.

### Voice memos or ringtones are silent in the AppImage
Use a current AppImage (historically, required GStreamer plugins were bundled starting in 1.0.40+) or use the `.deb` or `.rpm` package.

### App is slow to start the first time
Let **Ratspeak Core** and **Ratspeak** finish their initial startup before retrying. If startup stalls repeatedly after reopening, capture logs under [Collecting diagnostic logs](#still-stuck).

---

## Connecting and peers \{#connecting-and-peers}
### I can't see any peers
1. Confirm **Ratspeak Core** is running, then open **Ratspeak Core → Network** and confirm at least one card in **Connectivity** shows **Connected** (a fresh install enables no interfaces automatically).
2. **Local Network (AutoInterface):** Both devices must share a LAN that allows IPv6 multicast (many guest/corporate Wi-Fi SSIDs block it).
3. **TCP:** Verify host/port reachability (`nc -zv host port`).
4. **LoRa:** Match exact frequency, bandwidth, spreading factor, coding rate, preamble, and IFAC on both ends.

### I can't reach a public Ratspeak TCP server
Ruby (`1.ratspeak.org:4141`), Emerald (`2.ratspeak.org:4242` / `rns.ratspeak.org:4242`), and Diamond (`3.ratspeak.org:4343`) are best-effort public servers:
- If only **Diamond** refuses you, check [Diamond's stricter peer/IP limits](../networking/ip-internet-and-i2p.md#public-ratspeak-tcp-servers).
- Try another public server, an **Unofficial** community server, or [host your own VPS hub](../deployment/vps-and-backbone.md).

### Peers or Network views are laggy with many nodes
Keep **Older / unknown** collapsed and use search. In **Ratspeak**, enable **Settings → Privacy and blocking → Hide known spam peers**. Large announce tables are normal on public backbones — narrow the view rather than resetting your router.

### Auto-announce isn't broadcasting
In **Ratspeak**, verify **Settings → Privacy and blocking → Announces → Auto-announce** is not set to **Never**, and confirm at least one interface in **Ratspeak Core → Network** is **Connected**. Manual **Announce** always works regardless of the schedule.

---

## Radios and Bluetooth \{#radios-and-bluetooth}
### My RNode doesn't show up in "Set up a radio"
Open **Ratspeak Core → Network → Set up a radio** and check these platform requirements:
- **Linux:** Ratspeak Core's `.deb` and `.rpm` packages install `/usr/lib/udev/rules.d/70-ratspeak-core.rules`. For the AppImage, copy [`70-ratspeak-core.rules`](https://github.com/ratspeak/ratspeak-core/blob/main/src-tauri/resources/linux/70-ratspeak-core.rules) to `/etc/udev/rules.d/` and run `sudo udevadm control --reload-rules && sudo udevadm trigger` (or add yourself to `dialout` or `uucp` and log out and back in).
- **macOS:** Confirm `/dev/cu.usbserial-*` or `/dev/cu.usbmodem*` appears.
- **Windows:** Install the CP210x or CH340 driver matching your board's USB bridge.
- **iOS:** USB serial radios are not supported — use Bluetooth (BLE RNode) or Wi-Fi (RNode TCP bridge).
- **Try another USB cable:** Many shipped cables are charge-only.

### Android Bluetooth RNode stays on "Initializing RNode"
Use current releases (which include the in-app RNode PIN prompt). Put the radio into pairing mode, enter its PIN, and pause any competing reconnecting radio in **Ratspeak Core → Network** before adding another.

### Bluetooth Peer sees nothing
- Both devices must run **Ratspeak Core 1.0.0+** (or legacy 1.1.0+; historically, 1.0.44 and earlier used a different BLE service UUID and cannot pair with newer builds).
- Grant OS Bluetooth permissions to **Ratspeak Core** and bring devices close together.
- Windows builds do not advertise as BLE peripherals; have the other device advertise.
- On Linux, verify `systemctl status bluetooth` and BlueZ LE peripheral support.

---

## Messaging and delivery \{#messaging-and-delivery}
### Messaging says `service_unavailable` or `lxmf_not_initialized`
Confirm **Ratspeak Core** is running. These errors are normal briefly during startup or identity switching; wait for setup to finish and retry.

### Messages aren't delivering / Path not found
- Confirm **Ratspeak Core** is running, an interface is **Connected**, and check the peer's **Reachability** in **Peers**.
- Reticulum expires stale paths: wait for the peer's next announce, or rely on **Keep trying to send** (24-hour retry) and a reachable [Offline Inbox](../using-ratspeak/offline-inbox.md).
- Keep attachments under the recipient's incoming limit (Ratspeak defaults to **1 MB**) and small over LoRa.

### High latency on LoRa
Compare radio presets and test a short message over one hop first. Slower presets have longer time-on-air; do not repeatedly resend while a message is still queued.

---

## Voice calls and audio \{#voice-calls-and-audio}
### Voice call button never appears
Confirm **Ratspeak Core** is running (otherwise Calls shows **Turn on Ratspeak Core to call**), your build enables `lxst-voice` (default on public builds), and no other call is already active.

### Microphone permission was denied
Re-enable microphone access in OS settings:
- **macOS:** System Settings → Privacy & Security → Microphone — enable **Ratspeak Core** (it records audio for desktop calls and voice messages).
- **Windows:** Settings → Privacy & security → Microphone → **Let desktop apps access your microphone**.
- **Linux:** Verify PulseAudio/PipeWire sources (`pactl list short sources`).
- **Android / iOS:** System App Settings → Ratspeak → Microphone.

### Incoming call surface never opens
Incoming calls are accepted only from **saved contacts** or **direct zero-hop peers** (routed non-contacts are rejected automatically). Save the caller as a contact first, check **Blocked people** in **Ratspeak**, and check **Ratspeak Core → Activity → Review → Clear network drops** if ten rejected attempts triggered an automatic spam block.

### Call connects but there is no audio
Confirm both sides granted microphone permission, check OS default input/output devices (`pactl info` on Linux), and confirm Mute isn't enabled. On Android, a denied mic permission starts the call listen-only.

---

## Identity and database \{#identity-and-database}
### I lost my identity
Restore it in **Ratspeak Core** via **Restore an identity** (setup) or **Identity → Import or restore** using your 12-word recovery phrase, `.rsi` backup, or raw Reticulum key. Entering the wrong PIN 10 times wipes the encrypted identity; restore it from a backup or recovery phrase. Without a backup or phrase, a lost private key cannot be recovered. See [Identity and backups](../ratspeak-core/identity.md).

### "Ratspeak is already open" \{#ratspeak-is-already-open}
Only one **Ratspeak Core** host (`ratspeakd`) or instance can open a profile directory (`org.ratspeak.desktop`) at once. Turn off **Ratspeak Core** (from the menu bar or system tray **Turn off Ratspeak Core…**, **Ratspeak Core → Settings → Turn off Ratspeak Core**, or `ratspeakctl stop`) and quit any other copy before relaunching.

### "Update Ratspeak"
Your profile was saved by a newer version (for example, a profile updated by Ratspeak Core 1.0.0 cannot be opened by legacy 1.x builds, and historically 1.1.0+ could not be opened by 1.0.44). Install the latest release of **Ratspeak Core** and **Ratspeak** to open it safely.

### "Database is locked"
Turn off **Ratspeak Core** — do not just quit **Ratspeak** — and stop any remaining `ratspeakd` process or other instance sharing the profile, then relaunch.

:::danger[Do not delete `ratspeak.db-wal`]
`ratspeak.db-wal` holds recent uncheckpointed messages and state. Deleting it can corrupt the database or lose recent messages.
:::

---

## Ratspeak Handheld \{#ratspeak-handheld}
For **Ratspeak Handheld 2.4.0 beta**, start with the [Handheld guide](../hardware/handheld-guide.md) and your board's page ([T-Deck Plus](../hardware/t-deck-plus.md), [T-Pager](../hardware/t-pager.md), [Cardputer Adv](../hardware/cardputer-adv.md), or [ThinkNode M9](../hardware/thinknode-m9.md)).

- **T-Pager custom frequency:** Open **Settings → Device → Developer Radio Controls**, hold the encoder button to unlock, then edit under **Settings → LoRa → Frequency** ([step-by-step](../hardware/t-pager.md#select-a-frequency-without-touch)).
- **Cardputer has no LoRa:** Requires the **Cap LoRa-1262** module and matched antenna.
- **Sent vs. Delivered:** `sent` means transmission started; only a verified proof marks `delivered`.
- **Not heard after a new install:** Check **Settings → Identity → Stamps**. **Finding** means the device is still making its announce stamp and holds its first announce until it is ready. Installing with the [web flasher](../hardware/flashing-firmware.md#web-flasher) makes the stamp in seconds.
- **Message stays on `stamping`:** The device is making the stamp an Offline Inbox or recipient asks for. **Message actions** shows how long it has been working; **Stop sending** keeps it as `not sent`, and **Retry delivery** sends it again. See [Offline Inbox](../hardware/handheld-guide.md#offline-inbox).
- **Save retry / storage warning:** Let pending operations finish and inspect the SD card — do not format just to clear a warning.
- **Reset recovery at boot:** An interrupted reset paused identity loading; follow [Handheld recovery](../hardware/handheld-guide.md#restart-erase-and-recovery).

---

## Collecting diagnostic logs \{#still-stuck}
File bug reports in the matching repository:
- **Ratspeak (messenger bugs):** [github.com/ratspeak/Ratspeak/issues](https://github.com/ratspeak/Ratspeak/issues)
- **Ratspeak Core (network, host, or Core bugs):** [github.com/ratspeak/ratspeak-core/issues](https://github.com/ratspeak/ratspeak-core/issues)

Include both app versions (**Ratspeak Core** and **Ratspeak**), OS, device or radio model, connection type, and exact error. **Never include recovery phrases, private keys, PINs, or shared-instance control keys.**

On desktop, turn on **Ratspeak Core → Settings → Developer → Diagnostic log** and select **View** to inspect recent logs (message text and keys are omitted). You can also enable diagnostic logs for one session from a terminal:

```bash
RATSPEAK_DIAGNOSTICS=1 RATSPEAK_DIAGNOSTIC_FILE=1 ratspeak-core
RATSPEAK_DIAGNOSTICS=1 RATSPEAK_DIAGNOSTIC_FILE=1 ratspeak
```

For headless setups, pass the same environment variables to `ratspeakd`.

Each desktop process writes `ratspeak.log` inside its own subfolder (such as `host` and `network`) under:
- **macOS:** `~/Library/Application Support/Ratspeak/logs/`
- **Linux:** `$XDG_DATA_HOME/Ratspeak/logs/` (or `~/.local/share/Ratspeak/logs/`)
- **Windows:** `%LOCALAPPDATA%\Ratspeak\logs\`

For debug-enabled mobile builds: Android logs to logcat under `Ratspeak-<process>` tags (for example `adb logcat -s Ratspeak-host`); iOS logs to unified logging under subsystem `org.ratspeak` (with process category, such as `host`).
