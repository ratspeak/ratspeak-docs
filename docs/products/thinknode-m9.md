---
sidebar_position: 3.2
sidebar_label: ThinkNode M9
description: Elecrow ThinkNode M9 handheld setup, controls, flashing, storage, and limitations for Ratspeak Handheld v2.3.5.
---

# Ratspeak for ThinkNode M9

The Elecrow ThinkNode M9 is supported by [Ratspeak Handheld](https://github.com/ratspeak/ratspeak-handheld), alongside T-Deck Plus, T-Pager, and Cardputer Adv. This page describes **Ratspeak Handheld 2.3.5 beta**.

:::note Standalone only in v2.3.5
ThinkNode M9 ships a **Standalone** image only (`m9-standalone.bin`) in v2.3.5. There is no Full, RNode, or bmorcelli's Launcher image for M9 in this release, and M9 has no supported audio hardware (no voice memos).
:::

## Hardware

The Elecrow ThinkNode M9 includes:

- **MCU & memory:** ESP32-S3, 16 MB flash, octal PSRAM
- **Radio:** Semtech LR1110 LoRa transceiver
- **Display & input:** ST7789 color display and QWERTY keyboard
- **USB & storage:** CH340 USB-to-UART serial bridge and microSD slot
- **GNSS:** Built-in GPS/GNSS receiver for time sync
- **Audio:** No supported audio hardware

Match your hardware variant and antenna to the radio band permitted in your region.

:::danger Attach an antenna before transmitting
Always attach a suitable LoRa antenna before powering the radio. Transmitting without an antenna can permanently damage the RF hardware.
:::

## Install

Use `m9-standalone.bin` from [Ratspeak Handheld releases](https://github.com/ratspeak/ratspeak-handheld/releases/tag/v2.3.5):

- **Browser (recommended):** Select **ThinkNode M9** on the [download page](https://ratspeak.org/download.html), choose **Messenger only** (Standalone), and select **Flash in browser** in Chrome or Edge. You can also upload a downloaded `m9-standalone.bin` on the [advanced flasher](https://ratspeak.org/flash.html) **Upload** tab.
- **CLI (`esptool`):** Follow [esptool flashing](../hardware/flashing-firmware.md#esptool) using `m9-standalone.bin` at `--baud 115200`.

:::warning Back up first and keep the power switch on
Compatible web updates preserve identity, messages, and settings; a factory `esptool` flash wipes internal storage (16 MB = `16,777,216` bytes). On ThinkNode M9, **leave the main power switch ON** while connected by USB so `esptool` / the web flasher can enter download mode automatically.
:::

If no serial port appears on Windows or macOS, verify you are using a USB data cable (not charge-only) and install the CH340 USB-serial driver.

## First boot and controls

On first boot, Standalone mode creates a Reticulum identity and prompts for a display name and timezone. Share your Ratspeak contact QR to include your name, address, identity, and public key, or **Legacy** for an `lxma://` QR compatible with Sideband, Columba, and MeshChatX.

- Navigate conversations and menus with the keyboard; use **up/down** to select messages and **Enter** to open a message's details or actions.
- Continuing past the top or bottom of a conversation loads the next page of history.
- See the [Handheld guide](../hardware/handheld-guide.md) for drafts, delivery states, radio presets (default **Medium Fast**, EU868 at `868.000 MHz`), Wi-Fi bridging, and recovery.

## Storage and identity import

Internal storage keeps recent messages on `littlefs`. Insert a microSD card for longer history and backups. ThinkNode M9 uses the `/m9` root directory on SD:

| Path on SD card | Purpose |
|---|---|
| `/m9/config/user.json` | User configuration |
| `/m9/messages` | Stored message history |
| `/m9/contacts` | Saved contacts |
| `/m9/identity/identity.key` | Active identity key |
| `/m9/identity/import.identity` | Drop a 64-byte Reticulum identity file here to import |

## Build from source

Use the [shared handheld build instructions](../hardware/flashing-firmware.md#build-from-source) with `DEVICE=m9` (for example `make package DEVICE=m9`). Because M9 builds Standalone only, it does not require Arduino CLI.

## License

Ratspeak Handheld Standalone firmware and its bundled Rust protocol core (`rsReticulumLite` and `rsLXMFLite`) are published under the [Reticulum License](../reference/licenses.md). See the repository's [third-party notices](https://github.com/ratspeak/ratspeak-handheld/blob/main/THIRD_PARTY_NOTICES.md).
