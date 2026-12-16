---
sidebar_label: Troubleshooting
description: Categorized troubleshooting guide for Ratspeak desktop, mobile, radios, Bluetooth, voice calls, database locks, and handhelds.
---

# Troubleshooting

These checks cover **Ratspeak 1.1.0+**. Note your app version and OS before applying workarounds.

## Quick symptom router

| What's going wrong? | Jump to |
|---|---|
| Won't open, Gatekeeper/SmartScreen, blank Linux window, double titlebar, tray icon | [Launching & OS warnings](#launching-and-os-warnings) |
| No peers showing, can't reach public server, Bluetooth Peer sees nothing | [Connecting & peers](#connecting-and-peers) |
| USB or Bluetooth RNode not detected or stuck initializing | [Radios & Bluetooth](#radios-and-bluetooth) |
| Messages stuck/failing, path not found, slow LoRa, service unavailable | [Messaging & delivery](#messaging-and-delivery) |
| No Call button, mic denied, calls don't ring, connected with no audio | [Voice calls & audio](#voice-calls-and-audio) |
| Lost identity, "Ratspeak is already open", "Update Ratspeak", database locked | [Identity & database](#identity-and-database) |
| T-Deck, T-Pager, Cardputer Adv, ThinkNode M9 issues | [Ratspeak Handheld](#ratspeak-handheld) |
| Need logs to file a bug report | [Collecting diagnostic logs](#still-stuck) |

---

## Launching and OS warnings \{#launching-and-os-warnings}
### macOS says "unidentified developer" on first launch
Verify the download came from [Ratspeak releases](https://github.com/ratspeak/Ratspeak/releases) and check its checksum. After trying to open it, go to **System Settings → Privacy & Security → Open Anyway** ([Apple's guide](https://support.apple.com/en-us/102445)).

### Windows SmartScreen blocks the installer
Verify the installer checksum against the official release, then choose **More info → Run anyway** if permitted by device policy.

### Linux AppImage won't run
Make it executable (`chmod +x Ratspeak-*.AppImage`) and ensure FUSE 3 (`fuse3`, providing `fusermount3`) is installed (`sudo apt install fuse3`, `sudo dnf install fuse3`, or `sudo pacman -S fuse3`). Where FUSE is unavailable (containers), run `./Ratspeak-*.AppImage --appimage-extract-and-run` (or `APPIMAGE_EXTRACT_AND_RUN=1`).

### Gray, blank, or missing window on Linux
Update to Ratspeak 1.0.40+ (native Wayland AppImage support). Run the renderer diagnostic first:

```bash
ratspeak --webview-diag
```

To test whether Ratspeak's older-WebKitGTK DMA-BUF workaround is involved, launch once with `RATSPEAK_DISABLE_WEBKIT_DMABUF_WORKAROUND=1 ratspeak`, or test under X11 with `GDK_BACKEND=x11 ./Ratspeak-*.AppImage`. On NixOS, build/package with native libraries rather than running a `.deb`.

### Two title bars under Sway, Hyprland, or niri
Adjust **Settings → General → Window → Window decorations** (**Automatic**, **On**, or **Off**) and restart Ratspeak.

### Closing the Linux window quits Ratspeak
Closing hides to the tray only when **Settings → General → Window → Tray icon** is on and your desktop provides a tray (GNOME requires an AppIndicator extension).

### Voice memos or ringtones are silent in the AppImage
Update to 1.0.40+ (bundles required GStreamer plugins) or use the `.deb` / `.rpm` package.

### App is slow to start the first time
Let the initial startup screen complete before retrying. If it stalls repeatedly after reopening, capture logs under [Collecting diagnostic logs](#still-stuck).

---

## Connecting and peers \{#connecting-and-peers}
### I can't see any peers
1. Open **Network** and confirm at least one card in **Connectivity** shows **Connected** (a fresh install enables no interfaces automatically).
2. **Local Network (AutoInterface):** Both devices must share a LAN that allows IPv6 multicast (many guest/corporate Wi-Fi SSIDs block it).
3. **TCP:** Verify host/port reachability (`nc -zv host port`).
4. **LoRa:** Match exact frequency, bandwidth, spreading factor, coding rate, preamble, and IFAC on both ends.

### I can't reach a public Ratspeak TCP server
Ruby (`1.ratspeak.org:4141`), Emerald (`2.ratspeak.org:4242` / `rns.ratspeak.org:4242`), and Diamond (`3.ratspeak.org:4343`) are best-effort public servers:
- If only **Diamond** refuses you, check [Diamond's stricter peer/IP limits](../networking/ip-internet-and-i2p.md#public-ratspeak-tcp-servers).
- Try another public server, an **Unofficial** community server, or [host your own VPS hub](../deployment/vps-and-backbone.md).

### Peers or Network views are laggy with many nodes
Keep **Older / unknown** collapsed and use search. Enable **Settings → Privacy and blocking → Hide known spam peers**. Large announce tables are normal on public backbones — narrow the view rather than resetting your router.

### Auto-announce isn't broadcasting
Verify **Settings → Network → Auto-announce** is not set to **Never** and at least one interface is **Connected**. Manual **Announce** always works regardless of the schedule.

---

## Radios and Bluetooth \{#radios-and-bluetooth}
### My RNode doesn't show up in "Set up a radio"
- **Linux:** `.deb`/`.rpm` packages install `/usr/lib/udev/rules.d/70-ratspeak.rules`. For the AppImage, copy [`70-ratspeak.rules`](https://github.com/ratspeak/Ratspeak/blob/v1.1.0/src-tauri/resources/linux/70-ratspeak.rules) to `/etc/udev/rules.d/` and run `sudo udevadm control --reload && sudo udevadm trigger` (or add yourself to `dialout`/`uucp` and re-login).
- **macOS:** Confirm `/dev/cu.usbserial-*` or `/dev/cu.usbmodem*` appears.
- **Windows:** Install the CP210x or CH340 driver matching your board's USB bridge.
- **iOS:** USB serial radios are not supported — use Bluetooth (BLE RNode) or Wi-Fi (RNode TCP bridge).
- **Try another USB cable:** Many shipped cables are charge-only.

### Android Bluetooth RNode stays on "Initializing RNode"
Update to 1.1.0+ (includes in-app RNode PIN prompt). Put the radio into pairing mode, enter its PIN, and pause any competing reconnecting radio in **Network** before adding another.

### Bluetooth Peer sees nothing
- Both devices must be on **1.1.0+** (or both on 1.0.44 and earlier — the BLE service UUID changed in 1.1.0).
- Grant OS Bluetooth permissions and bring devices close together.
- Windows `.exe`/`.msi` builds do not advertise as BLE peripherals; have the other device advertise.
- On Linux, verify `systemctl status bluetooth` and BlueZ LE peripheral support.

---

## Messaging and delivery \{#messaging-and-delivery}
### Messaging says `service_unavailable` or `lxmf_not_initialized`
Normal briefly during startup or identity switching. Wait for setup to finish and retry.

### Messages aren't delivering / Path not found
- Confirm an interface is **Connected** and check the peer's **Reachability** in **Peers**.
- Reticulum expires stale paths: wait for the peer's next announce, or rely on **Keep trying to send** (24-hour retry) and a reachable [Offline Inbox](../using-ratspeak/offline-inbox.md).
- Keep attachments under the recipient's incoming limit (Ratspeak defaults to **1 MB**) and small over LoRa.

### High latency on LoRa
Compare radio presets and test a short message over one hop first. Slower presets have longer time-on-air; do not repeatedly resend while a message is still queued.

---

## Voice calls and audio \{#voice-calls-and-audio}
### Voice call button never appears
Requires a build with `lxst-voice` enabled (default on public builds) and no other call already active.

### Microphone permission was denied
Re-enable microphone access in OS settings:
- **macOS:** System Settings → Privacy & Security → Microphone
- **Windows:** Settings → Privacy & security → Microphone → **Let desktop apps access your microphone**
- **Linux:** Verify PulseAudio/PipeWire sources (`pactl list short sources`)
- **Android / iOS:** System App Settings → Ratspeak → Microphone

### Incoming call surface never opens
Incoming calls are accepted only from **saved contacts** or **direct zero-hop peers** (routed non-contacts are rejected automatically). Save the caller as a contact first, check **Blocked people**, and check **Activity → Review → Clear network drops** if ten rejected attempts triggered an automatic spam block.

### Call connects but there is no audio
Confirm both sides granted microphone permission, check OS default input/output devices (`pactl info` on Linux), and confirm Mute isn't enabled. On Android, a denied mic permission starts the call listen-only.

---

## Identity and database \{#identity-and-database}
### I lost my identity
Restore via **Restore an identity** (setup) or **Identity → Import or restore** using your 12-word recovery phrase, `.rsi` backup, or raw Reticulum key. Without a backup or phrase, a lost private key cannot be recovered.

### "Ratspeak is already open" \{#ratspeak-is-already-open}
Only one instance can open a profile directory at once. Quit any other copy (check the system tray and background processes) and relaunch.

### "Update Ratspeak"
Your profile was saved by a newer Ratspeak version (for example 1.1.0+ cannot be opened by 1.0.44). Install the latest release to open it safely.

### "Database is locked"
Quit all other Ratspeak instances and relaunch.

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
Before filing an issue at [github.com/ratspeak/Ratspeak/issues](https://github.com/ratspeak/Ratspeak/issues), include your Ratspeak version, OS, device/radio model, connection type, and exact error. **Never include recovery phrases, private keys, PINs, or shared-instance control keys.**

Enable desktop diagnostic logs for one session:

```bash
RATSPEAK_DIAGNOSTICS=1 RATSPEAK_DIAGNOSTIC_FILE=1 ratspeak
```

Log file locations:
- **macOS:** `~/Library/Application Support/Ratspeak/logs/ratspeak.log`
- **Linux:** `$XDG_DATA_HOME/Ratspeak/logs/ratspeak.log` (or `~/.local/share/Ratspeak/logs/ratspeak.log`)
- **Windows:** `%LOCALAPPDATA%\Ratspeak\logs\ratspeak.log`

For debug-enabled mobile builds: Android uses `adb logcat -s RatspeakRust`; iOS uses logging subsystem `org.ratspeak.apple`.
