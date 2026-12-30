---
title: Flash Reticulum LoRa Handheld & RNode Firmware
sidebar_label: Flashing & backups
description: Install Ratspeak Handheld or RNode firmware from your browser, esptool, bmorcelli's Launcher, or source, and back up and restore a handheld.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Flashing firmware and backups

Install **Ratspeak Handheld** on a [T-Deck Plus](t-deck-plus.md), [T-Pager](t-pager.md) (SX1262), [Cardputer Adv](cardputer-adv.md) (with the Cap LoRa-1262), or [ThinkNode M9](thinknode-m9.md), or RNode firmware on a LoRa board.

:::danger[Attach an antenna first]
Transmitting without a LoRa antenna can permanently damage the radio.
:::

## Before flashing \{#before-flashing}
If the handheld already has messages or an identity you want to keep, [back it up](#back-up-an-existing-handheld).

| Firmware | What it does | File |
|---|---|---|
| **Messenger & radio** (Full) | Both of the below. Pick one each time the device starts. | `*-full.bin` |
| **Messenger only** (Standalone) | Send and read messages on the device itself. | `*-standalone.bin` |
| **Radio for phone or computer** (RNode) | LoRa radio for Ratspeak or another Reticulum app, over USB or Bluetooth. | `*-rnode.bin` |

ThinkNode M9 has **Messenger only**. File names start with `tdeck-`, `pager-`, `cardputer-`, or `m9-`, and are on the [v2.4.0 release page](https://github.com/ratspeak/ratspeak-handheld/releases/tag/v2.4.0).

## Choose an installation method

<Tabs groupId="flash-method">
<TabItem value="web" label="Web flasher (recommended)" default>

### Web flasher \{#web-flasher}
You need Chrome or Edge on a computer, and a USB data cable.

1. Open the [web flasher](https://ratspeak.org/flash.html#handhelds), then pick your device and firmware.
2. Plug in the device, click **Connect**, and choose its port. If it isn't listed, use [download mode](#recovery-download-mode).
3. Click **Flash**. Leave the cable in and the tab open until it finishes.

**Updates keep your identity, messages, and settings.** Changing to a different firmware option erases them. The flasher always asks before erasing, and nothing is written if you cancel.

At the end, the flasher restarts the device and makes its [stamps](handheld-guide.md#network-and-radio-settings), usually in a few seconds. If it shows **Finish stamps**, click it and choose the port again.

To install a `.bin` you downloaded or built, use the **Custom** tab.

**With screenshots:** [T-Deck Plus](/tutorials/webinstaller-flashing/lilygo-tdeck) · [RNode on Heltec LoRa32](/tutorials/webinstaller-flashing/heltec-lora32)

</TabItem>
<TabItem value="esptool" label="esptool (CLI)">

### esptool \{#esptool}
:::danger[Factory installation erases internal data]
`erase-flash` wipes your identity, messages, and settings. [Back up first](#back-up-an-existing-handheld), or update with the web flasher to keep them.
:::

Install `esptool` in a virtual environment (Linux/macOS; on Windows use `py -m venv` and `handheld-tools\Scripts\python.exe`):

```bash
python3 -m venv handheld-tools
. handheld-tools/bin/activate
python3 -m pip install esptool==5.2.0
```

Put the device in [download mode](#recovery-download-mode) and close anything else using its port. Replace `PORT` and `IMAGE.bin`, then flash. Don't use a `-standalone-launcher.bin` file here.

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

The screen stays black in download mode. Nothing is erased by entering it.

## After installation \{#verifying-the-flash-worked}
**Messenger & radio** starts with a menu to pick the mode; the others start directly. Set your name, timezone, and radio settings, then send a test message. If the device doesn't start, see [Handheld recovery](handheld-guide.md#restart-erase-and-recovery).

## RNode boards \{#rnode-rnodeconf}
For boards such as Heltec LoRa32, T-Beam, and RAK4631, use the **RNode** tab of the [web flasher](https://ratspeak.org/flash.html#rnode) ([walkthrough](/tutorials/webinstaller-flashing/heltec-lora32)).

From a terminal, use `rnodeconf-rs -a` from [rsReticulum](../developers/rsreticulum.md), or Python's `rnodeconf --autoinstall` ([walkthrough](/tutorials/flashing-from-source/heltec-lora32)).
