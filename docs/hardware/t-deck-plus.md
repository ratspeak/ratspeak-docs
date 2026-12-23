---
title: LilyGO T-Deck Plus Reticulum & LoRa Mesh Firmware
sidebar_label: T-Deck Plus
description: LilyGO T-Deck Plus specs, flashing, controls, radio settings, Wi-Fi bridging, and build instructions for Ratspeak Handheld v2.4.0.
---

# Ratspeak for T-Deck Plus

The LilyGO T-Deck Plus is supported by [Ratspeak Handheld](https://github.com/ratspeak/ratspeak-handheld), the unified successor to `rsDeck`, `rsPager`, and `rsCardputer`. This page describes **Ratspeak Handheld 2.4.0 beta**.

## Hardware

- **MCU & flash:** ESP32-S3, 16 MB flash
- **Radio:** Integrated LoRa transceiver (match hardware band and antenna to your region)
- **Display & input:** 320×240 touch display, QWERTY keyboard, trackball
- **Extras:** Battery, built-in GPS, audio (supports voice messages), optional microSD slot

:::danger[Attach an antenna before transmitting]
Attach a suitable LoRa antenna before powering the radio. Transmitting without an antenna can permanently damage the RF hardware.
:::

## Install & modes

The Full package (`tdeck-full.bin`) boots a launcher with two modes:

- **Standalone:** On-device Reticulum/LXMF messaging over LoRa or Wi-Fi, contacts, GPS time sync, voice messages, and SD storage.
- **RNode:** Host-controlled USB or BLE radio for Ratspeak, Sideband, or another Reticulum client.

Single-mode packages (`tdeck-standalone.bin`, `tdeck-rnode.bin`) and a bmorcelli's Launcher package (`tdeck-standalone-launcher.bin`) are also published in [v2.4.0 releases](https://github.com/ratspeak/ratspeak-handheld/releases/tag/v2.4.0).

- **Step-by-step browser walkthrough (with screenshots):** [Flash T-Deck Plus in the browser](/tutorials/webinstaller-flashing/lilygo-tdeck).
- **CLI (`esptool`), backups, download mode & Launcher:** [Flashing firmware](flashing-firmware.md).
- **Build from source (`DEVICE=tdeck`):** [Build T-Deck Plus from source](/tutorials/flashing-from-source/lilygo-tdeck).

:::warning[Back up first]
Compatible web flasher updates preserve identity, messages, and settings; a factory `esptool` flash wipes internal storage (16 MB = `16,777,216` bytes). [Back up first](flashing-firmware.md#back-up-an-existing-handheld).
:::

## First boot & controls

On first boot, Standalone creates an identity and prompts for a display name and timezone. Share your Ratspeak contact QR (name, address, identity, public key) or **Legacy** (`lxma://` QR compatible with Sideband, Columba, and MeshChatX).

Navigate the five bottom tabs (**Home**, **Chats**, **Contacts**, **Peers**, **Settings**) by touch or trackball:

- **Remove a saved contact:** Focus it with the trackball, hold the trackball button, then press **Enter** to confirm (**Backspace** cancels).
- **Custom frequency:** Open **Settings → Device → Developer Radio Controls**, hold the trackball button to unlock custom fields, then return to **Settings → LoRa → Frequency**. Use **A/D** (or `,`/`/` or left/right) to pick a digit, trackball up/down to tune, **Enter** to save, or hold trackball to cancel.
- **Download mode:** Switch power off, hold the trackball button, switch power on, release after a few seconds (screen stays black).

See the [Handheld guide](handheld-guide.md) for drafts, delivery states, long-message history, voice messages, and `/ratdeck` SD paths.

## Radio presets & Wi-Fi bridging

- **Default preset:** **Medium Fast**. Europe (EU868) uses **`868.000 MHz` (`868000000` Hz)**, 250 kHz BW, SF9, CR 4/5 (`5`), 17 dBm, 18-symbol preamble. Match frequency and preset with peers and follow local power/duty-cycle limits.
- **Wi-Fi Client:** Joins an existing Wi-Fi network; configure a TCP peer manually (no public server is auto-selected).
- **Wi-Fi Hotspot:** Creates a local Wi-Fi AP exposing a Reticulum TCP bridge through the T-Deck's LoRa radio (not an internet gateway). Client and Hotspot are mutually exclusive.

## Legacy rsDeck & license

Older `microReticulum` images (`rsdeck-` prefix) remain archived in [`ratspeak/rsDeck`](https://github.com/ratspeak/rsDeck) with incompatible partition layouts. Unified Standalone firmware and its Rust core are under the [Reticulum License](../reference/licenses.md); voice-message builds carry the non-commercial LXST license; bundled RNode firmware is GPLv3.
