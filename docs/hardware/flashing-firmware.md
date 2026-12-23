---
title: Flash Reticulum LoRa Handheld & RNode Firmware
sidebar_label: Flashing & backups
description: Flash Ratspeak Handheld v2.4.0 or RNode firmware via browser, esptool, bmorcelli's Launcher, or source, and back up/restore flash safely.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Flashing firmware and backups

Install **Ratspeak Handheld v2.4.0 beta** on [T-Deck Plus](t-deck-plus.md), [T-Pager](t-pager.md) (SX1262), [Cardputer Adv](cardputer-adv.md) (requires Cap LoRa-1262), or [ThinkNode M9](thinknode-m9.md), or flash upstream RNode firmware onto a dedicated LoRa board.

:::danger[Attach an antenna before transmitting]
Attach a suitable LoRa antenna before powering the radio. Transmitting without an antenna can permanently damage the RF stage.
:::

## Before flashing \{#before-flashing}
**Back up an existing handheld first.** Compatible web flasher updates preserve identity, messages, and settings; if an installation cannot be updated safely, the flasher prompts for **Erase and install** or **Cancel**.

| Package | Download page label | Included modes | Available devices |
|---|---|---|---|
| **Full** | Messenger and radio | Standalone + RNode + mode launcher | T-Deck Plus, T-Pager, Cardputer Adv |
| **Standalone** | Messenger only | On-device LXMF messenger (LoRa/Wi-Fi) | All four (T-Deck, T-Pager, Cardputer, M9) |
| **RNode** | Radio for your phone or computer | USB/BLE RNode for a host app | T-Deck Plus, T-Pager, Cardputer Adv |

Complete `.bin` filenames: `tdeck-full.bin`, `pager-standalone.bin`, `cardputer-rnode.bin`, `m9-standalone.bin` (from [v2.4.0 releases](https://github.com/ratspeak/ratspeak-handheld/releases/tag/v2.4.0)).

## Choose an installation method

<Tabs groupId="flash-method">
<TabItem value="web" label="Web flasher (recommended)" default>

### Web flasher \{#web-flasher}
Use **Chrome or Edge** on desktop with a USB data cable.

1. Open [ratspeak.org/download.html](https://ratspeak.org/download.html), select your device, choose its package under **Firmware**, and click **Flash in browser**.
2. Confirm the version and package (M9 supports Standalone only).
3. Connect USB and click **Select USB device** (enter [download mode](#recovery-download-mode) if it does not connect).
4. Click **Install Ratspeak** and keep the tab open until verification completes.

After installing, the flasher restarts the device and shows **Finding stamps…** while your browser makes the device's announce stamp, usually in a few seconds; some computers take up to a minute. Your private key stays on the device. If the board comes back on a new port, choose **Finish stamps** and pick it again. A device installed another way makes its stamp itself, which takes several minutes; see [stamps](handheld-guide.md#network-and-radio-settings).

To flash a local `.bin`, open the [advanced flasher](https://ratspeak.org/flash.html) **Upload** tab and click **Install firmware**.

**Illustrated browser tutorials (with screenshots):**
- [Flash Ratspeak Handheld on T-Deck Plus](/tutorials/webinstaller-flashing/lilygo-tdeck)
- [Flash upstream RNode on Heltec LoRa32](/tutorials/webinstaller-flashing/heltec-lora32)

</TabItem>
<TabItem value="esptool" label="esptool (CLI)">

### esptool \{#esptool}
:::danger[Factory installation erases internal data]
Running `erase-flash` wipes all internal data, including identity, messages, and settings. [Back up first](#back-up-an-existing-handheld). Use the web flasher to preserve compatible installations.
:::

Install `esptool` in a virtual environment (Linux/macOS; on Windows use `py -m venv` and `handheld-tools\Scripts\python.exe`):

```bash
python3 -m venv handheld-tools
. handheld-tools/bin/activate
python3 -m pip install esptool==5.2.0
```

Put the device into [download mode](#recovery-download-mode), close any browser flasher or serial monitor, replace `PORT` and `IMAGE.bin` (never use `-standalone-launcher.bin` here), and flash:

```bash
python3 -m esptool --chip esp32s3 --port PORT --baud 115200 erase-flash
python3 -m esptool --chip esp32s3 --port PORT --baud 115200 write-flash 0x0 IMAGE.bin
```

On ThinkNode M9, leave the power switch **ON** while flashing.

</TabItem>
<TabItem value="launcher" label="bmorcelli's Launcher">

### bmorcelli's Launcher \{#bmorcellis-launcher}
On T-Deck Plus, T-Pager, and Cardputer Adv (no M9 image), [bmorcelli's Launcher](https://github.com/bmorcelli/Launcher) can install `-standalone-launcher.bin` (Standalone) or `-rnode.bin` (RNode) from SD or web UI.

- Ratspeak stores data in a separate `littlefs` partition — back it up before resizing or deleting partitions.
- Switch the device off and on to return to Launcher.
- A Ratspeak factory reset clears only Ratspeak's data; Launcher's settings, saved Wi-Fi, and other apps' data stay. On 2.3.x, delete the board's SD folder instead of resetting; see [Restart, erase and recovery](handheld-guide.md#restart-erase-and-recovery).
- If internal storage holds another app's files, Ratspeak prompts before modifying it: **X** keeps it and restarts; **E** + **Enter** erases internal storage (the SD card is untouched).

</TabItem>
<TabItem value="source" label="Build from source">

### Build from source \{#build-from-source}
Follow the [T-Deck Plus source build tutorial](/tutorials/flashing-from-source/lilygo-tdeck) or the [ratspeak-handheld build instructions](https://github.com/ratspeak/ratspeak-handheld#build-from-source) with `DEVICE=tdeck`, `tpager`, `cardputer`, or `m9`. Packaged images are written to `dist/`.

</TabItem>
</Tabs>

## Backups and recovery

### Back up an existing handheld \{#back-up-an-existing-handheld}
1. Power off and copy the microSD card to your computer (if inserted).
2. Enter [download mode](#recovery-download-mode) and dump full flash with `esptool`:

```bash
python3 -m esptool --chip esp32s3 --port PORT --after no-reset read-flash 0 ALL handheld-backup.bin
python3 -m esptool --chip esp32s3 --port PORT --after no-reset verify-flash 0 handheld-backup.bin
```

Verify the backup file matches exact flash size before proceeding:

| Device | Exact backup size |
|---|---|
| T-Deck Plus, T-Pager, ThinkNode M9 | `16,777,216` bytes (16 MB) |
| Cardputer Adv | `8,388,608` bytes (8 MB) |

Keep the dump and SD copy private — they contain identity keys and saved Wi-Fi credentials.

### Import an existing 64-byte identity from SD

On T-Deck Plus (`/ratdeck/identity/import.identity`), T-Pager (`/ratpager/identity/import.identity`), and ThinkNode M9 (`/m9/identity/import.identity`), copy your 64-byte Reticulum identity file to that SD path, open **Settings → Identity → Import Identity**, select the imported slot, verify your address, and remove the file from SD. (Cardputer does not have this menu — use a full flash backup.)

### Restore a full backup

Connect the **same device** in download mode:

```bash
python3 -m esptool --chip esp32s3 --port PORT --after no-reset write-flash 0 handheld-backup.bin
python3 -m esptool --chip esp32s3 --port PORT --after no-reset verify-flash 0 handheld-backup.bin
```

Restore the matching SD card copy before rebooting. Never restore a full backup onto a second board to run duplicate identities simultaneously.

## Recovery (download mode) \{#recovery-download-mode}
| Device | How to enter download mode |
|---|---|
| **T-Deck Plus** | Power OFF, connect USB, hold **trackball button**, switch power ON, release after a few seconds. |
| **T-Pager** | Connect USB, hold **BOOT**, tap **RST**, release **BOOT** (reset manually after flashing). |
| **Cardputer Adv** | Side power OFF, hold **G0** while plugging in USB, release **G0**. |
| **ThinkNode M9** | Leave power switch **ON** and connect USB; `esptool` enters download mode automatically (`--baud 115200`). |

The screen stays black in download mode; entering download mode does not erase data.

## After installation \{#verifying-the-flash-worked}
A Full install boots the mode launcher; single-mode builds start directly. Set your display name, timezone, and radio settings, then send a test message to a peer. If startup fails, capture a 115200-baud serial log and see [Handheld recovery](handheld-guide.md#restart-erase-and-recovery).

## Dedicated RNode boards (`rnodeconf-rs` / `rnodeconf`) \{#rnode-rnodeconf}
For standalone RNode boards (Heltec LoRa32, T-Beam, RAK4631, etc.), use `rnodeconf-rs -a` (from [rsReticulum](../developers/rsreticulum.md)) or Python `rnodeconf --autoinstall`. Follow the [Heltec `rnodeconf` tutorial](/tutorials/flashing-from-source/heltec-lora32) for step-by-step instructions.
