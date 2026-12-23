---
title: Elecrow ThinkNode M9 Reticulum & LoRa Firmware
sidebar_label: ThinkNode M9
description: Elecrow ThinkNode M9 specs, flashing, keyboard controls, storage, and Standalone-only scope for Ratspeak Handheld v2.4.0.
---

# Ratspeak for ThinkNode M9

The Elecrow ThinkNode M9 runs [Ratspeak Handheld](https://github.com/ratspeak/ratspeak-handheld). This page describes **Ratspeak Handheld 2.4.0 beta**.

:::note[Standalone only in v2.4.0]
ThinkNode M9 ships a **Standalone** image only (`m9-standalone.bin`) in v2.4.0. There is no Full, RNode, or bmorcelli's Launcher image for M9 in this release, and M9 has no supported audio hardware (no voice messages).
:::

## Hardware

- **MCU & memory:** ESP32-S3, 16 MB flash (`16,777,216` bytes), octal PSRAM
- **Radio:** Semtech **LR1110** LoRa transceiver
- **Display & input:** ST7789 color display, QWERTY keyboard
- **USB & extras:** CH340 USB-to-UART serial bridge, built-in GNSS, microSD slot (`/m9`)
- **Audio:** No supported audio hardware

:::danger[Attach an antenna before transmitting]
Attach a suitable LoRa antenna matched to your region's band before powering the radio.
:::

## Install

Use `m9-standalone.bin` from [Ratspeak Handheld v2.4.0](https://github.com/ratspeak/ratspeak-handheld/releases/tag/v2.4.0):

- **Browser (recommended):** Select **ThinkNode M9** on the [download page](https://ratspeak.org/download.html), choose **Messenger only** (Standalone), and select **Flash in browser** in Chrome or Edge — or upload `m9-standalone.bin` on the [advanced flasher](https://ratspeak.org/flash.html) **Upload** tab.
- **CLI (`esptool`):** Follow [Flashing firmware](flashing-firmware.md#esptool) at `--baud 115200`.

:::warning[Leave the power switch ON while flashing]
Compatible web updates preserve identity, messages, and settings; a factory `esptool` flash wipes internal storage (16 MB). On ThinkNode M9, keep the **main power switch ON** while connected by USB so the flasher can enter download mode. If no port appears on Windows/macOS, install the CH340 driver and verify you have a USB data cable.
:::

## Controls & storage

- Navigate conversations with the keyboard; use **up/down** to select messages and **Enter** to open details/actions. Scrolling past the top or bottom loads the next chunk of history.
- Internal flash stores the identity, settings, contacts, and recent messages. Insert a microSD card for full message history under `/m9`:

| SD path | Purpose |
|---|---|
| `/m9/messages` | Stored message history |
| `/m9/contacts` | Copies of saved contacts |
| `/m9/identity/import.identity` | Place a 64-byte Reticulum identity file here to import |

Deleting `/m9` clears the messages stored on the card; the identity, settings, and contacts stay on the device. The card is not a complete backup.

See the [Handheld guide](handheld-guide.md) for delivery states, radio presets (**Medium Fast**, EU868 `868.000 MHz`), Wi-Fi bridging, and recovery.

## Build from source & license

Build with `make package DEVICE=m9` following [Flashing firmware](flashing-firmware.md#build-from-source) (Arduino CLI is not needed for M9). Published under the [Reticulum License](../reference/licenses.md); see [third-party notices](https://github.com/ratspeak/ratspeak-handheld/blob/main/THIRD_PARTY_NOTICES.md).
