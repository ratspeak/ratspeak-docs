---
title: M5Stack Cardputer Adv Reticulum & LoRa Firmware
sidebar_label: Cardputer Adv
description: M5Stack Cardputer Adv (with Cap LoRa-1262) specs, flashing, keyboard controls, and storage for Ratspeak Handheld v2.4.0.
---

# Ratspeak for Cardputer Adv

The M5Stack Cardputer Adv runs [Ratspeak Handheld](https://github.com/ratspeak/ratspeak-handheld). This page describes **Ratspeak Handheld 2.4.0 beta**.

## Hardware

- **MCU & flash:** ESP32-S3, **8 MB flash** (`8,388,608` bytes)
- **Radio:** Requires the **Cap LoRa-1262** (SX1262) module for LoRa — the Cardputer Adv alone has no LoRa transceiver
- **Display & input:** 240×135 display, compact QWERTY keyboard
- **Extras:** Battery, audio (voice messages), microSD slot (`/ratcom`)

:::danger[Attach an antenna before transmitting]
Attach a suitable LoRa antenna to the Cap LoRa-1262 before powering the radio.
:::

## Install & modes

Flash via the [download page](https://ratspeak.org/download.html#cardputer) or download from [v2.4.0 releases](https://github.com/ratspeak/ratspeak-handheld/releases/tag/v2.4.0): `cardputer-full.bin` (Standalone + RNode + launcher), `cardputer-standalone.bin`, `cardputer-rnode.bin`, or `cardputer-standalone-launcher.bin` for [bmorcelli's Launcher](flashing-firmware.md#bmorcellis-launcher). Source builds use `DEVICE=cardputer`.

:::warning[Back up 8 MB flash and SD card first]
Compatible web updates preserve data; a factory `esptool` flash wipes internal storage (8 MB = `8,388,608` bytes). See [Flashing firmware](flashing-firmware.md) for backup and download-mode steps.
:::

In Standalone mode, Cardputer supports LoRa and Wi-Fi (not BLE messaging). In RNode mode, it acts as a USB or BLE radio for a host client.

## Keyboard controls

| Shortcut | Action |
|---|---|
| `Fn + Arrows` | Move through lists / switch tabs (`Tab` / `Shift+Tab` also switches tabs outside chat) |
| `Enter` | Open / confirm / play or pause selected audio |
| `Backspace` / `Fn + Backspace` | Back (outside editor) or delete / forward-delete |
| `Ctrl + H` / `Ctrl + M` / `Ctrl + N` / `Ctrl + S` | Help / Messages / New message / Settings |
| `Fn + Up / Down`, then `M` | Select messages in chat / open message actions |
| `Ctrl + V` | Open voice-message recorder |
| `Fn + Left / Right` (+ `Shift`) | Paginate Messages list (jump to first/last page) |

Screen dimming does not power off the Cardputer — use the side power switch after pending saves complete.

## Radio & storage

- **Settings → LoRa** exposes presets and custom frequency, SF, BW, CR, TX power, and preamble directly (no developer-unlock screen needed). Follow local frequency, power, and duty-cycle rules.
- With an SD card inserted, Cardputer stores full message history on SD automatically; without a card, internal flash retains the newest messages. Check **Settings → Storage**. Deleting `/ratcom` clears the messages and voice clips on the card; the identity, settings, and contacts stay on the device. See the [Handheld guide](handheld-guide.md) for full messaging and recovery behavior.
- **Settings → Offline Inbox** shows the delivery choice as **Delivery ALWAYS: inbox only**. **Settings → Identity** shows **Stamps: Ready** once the announce stamp is made; see [stamps](handheld-guide.md#network-and-radio-settings).

## Legacy rsCardputer & license

Older `rscardputer-` releases remain in [`ratspeak/rsCardputer`](https://github.com/ratspeak/rsCardputer) (do not mix legacy and unified partition layouts). Unified firmware is under the [Reticulum License](../reference/licenses.md) (non-commercial LXST license for voice messages; GPLv3 for bundled RNode).
