---
title: LilyGO T-Pager Reticulum & LoRa Mesh Firmware
sidebar_label: T-Pager
description: LilyGO T-Pager (SX1262) specs, flashing, scroll-encoder controls, power buttons, and storage for Ratspeak Handheld v2.4.0.
---

# Ratspeak for T-Pager

The LilyGO T-Pager (SX1262 variant) runs [Ratspeak Handheld](https://github.com/ratspeak/ratspeak-handheld). This page describes **Ratspeak Handheld 2.4.0 beta**.

## Hardware

- **MCU & flash:** ESP32-S3, 16 MB flash
- **Radio:** **SX1262** LoRa transceiver (other T-Pager radio variants are not interchangeable targets)
- **Display & input:** 480×222 display, QWERTY keyboard, rotary scroll encoder
- **Extras:** GPS, audio (voice messages), optional microSD slot (`/ratpager`)

:::danger[Attach an antenna before transmitting]
Attach a suitable LoRa antenna matched to your region's band before powering the radio.
:::

## Install & modes

Download from [v2.4.0 releases](https://github.com/ratspeak/ratspeak-handheld/releases/tag/v2.4.0) or flash via the [download page](https://ratspeak.org/download.html#tpager) (`pager-full.bin`, `pager-standalone.bin`, `pager-rnode.bin`, or `pager-standalone-launcher.bin` for [bmorcelli's Launcher](flashing-firmware.md#bmorcellis-launcher)).

:::warning[Back up first]
Compatible web flasher updates preserve identity, messages, and settings; a factory `esptool` flash wipes internal storage (16 MB = `16,777,216` bytes). [Back up first](flashing-firmware.md#back-up-an-existing-handheld).
:::

- **Download mode:** Hold **BOOT**, tap **RST**, release **BOOT**; reset manually after writing finishes.
- **Source build:** See [Flashing firmware](flashing-firmware.md#build-from-source) with `DEVICE=tpager`.

## Scroll-encoder controls

- Turn the scroll encoder to move between tabs; click or press **Enter** to enter the tab (the first click enters the screen without activating a control).
- **Backspace** returns to tab navigation; **Alt+Backspace** acts as Escape to cancel an edit.
- On a selected setting, press **Enter** or click to edit, turn **up** to increase / **down** to decrease, **Enter** to save, **Backspace** to cancel.
- **In conversations:** Turn down from the composer for **Voice message** and **Send**; turn up to browse history; click to play/pause audio or open a message; **M** opens message actions.

### Select a custom frequency without touch \{#select-a-frequency-without-touch}
1. Open **Settings → Device → Developer Radio Controls** and hold the encoder button to unlock custom fields.
2. Open **Settings → LoRa → Frequency** and press **Enter** or click to edit. Use **A/D** (or `,`/`/`) to choose the highlighted digit.
3. Turn the encoder up/down or type digits (**Alt+Q…P** enters `1…0`).
4. Press **Enter** to save, **Alt+Backspace** to cancel, or **Backspace** to step back one digit.

### Power buttons

- **Short BOOT press:** Sleep / wake display.
- **Hold BOOT (screen on):** Open power-off confirmation (prefer confirmed shutdown so pending saves finish; 6-second hold forces power-off).
- **PWR:** Power on from shutdown. **RST:** Reset.

## Legacy rsPager & license

Older `rspager-` images live in [`ratspeak/rsPager`](https://github.com/ratspeak/rsPager). Unified firmware uses the `pager-` prefix under the [Reticulum License](../reference/licenses.md) (non-commercial LXST license for voice messages; GPLv3 for bundled RNode). See the [Handheld guide](handheld-guide.md) for messaging, presets, and storage recovery.
