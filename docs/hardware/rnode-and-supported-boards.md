---
title: Supported LoRa Boards, RNodes & Reticulum Handhelds
sidebar_label: Buying guide & boards
description: Compare supported Ratspeak Handheld devices, RNode transceivers, and what to check before buying LoRa radio hardware.
---

# Hardware buying guide and supported boards

Choose hardware based on how you want to use Reticulum:

- **Dedicated RNode radio:** Adds a LoRa link to your phone, laptop, or Raspberry Pi running Ratspeak or `rnsd-rs`.
- **Standalone handheld:** Sends and receives LXMF messages directly on the device without a phone or computer.
- **Dual-mode handheld (`Full` package):** Boots a startup launcher letting you switch between **Standalone** and **RNode** on one piece of hardware.

## Handheld comparison (Ratspeak Handheld v2.4.0)

| Feature | [T-Deck Plus](t-deck-plus.md) | [T-Pager](t-pager.md) | [Cardputer Adv](cardputer-adv.md) | [ThinkNode M9](thinknode-m9.md) |
|---|---|---|---|---|
| **Released modes** | Full, Standalone, RNode | Full, Standalone, RNode | Full, Standalone, RNode | **Standalone only** |
| **Radio** | Integrated LoRa | **SX1262** variant | Requires **Cap LoRa-1262** | Semtech **LR1110** |
| **Display** | 320×240 touch | 480×222 non-touch | 240×135 compact | ST7789 color |
| **Input** | QWERTY + trackball + touch | QWERTY + scroll encoder | Compact QWERTY | QWERTY keyboard |
| **Flash** | 16 MB | 16 MB | 8 MB | 16 MB |
| **GPS / GNSS** | Yes | Yes | No | Yes |
| **Audio / Voice messages** | Yes | Yes | Yes | **No** |
| **bmorcelli's Launcher** | Yes | Yes | Yes | No |
| **Best for** | Best all-around touch + keyboard handheld | Pocketable pager with wide display & wheel | Ultra-compact modular build | Standalone QWERTY with LR1110 |

Download packages from [ratspeak.org/download.html](https://ratspeak.org/download.html) or [GitHub releases v2.4.0](https://github.com/ratspeak/ratspeak-handheld/releases/tag/v2.4.0). Do not flash legacy `rsDeck`, `rsPager`, or `rsCardputer` images with current unified procedures.

## Dedicated RNode boards & transceivers

An **RNode** is an open Reticulum LoRa transceiver (raw LoRa modulation, **not** LoRaWAN). Upstream RNode firmware supports a wide range of ESP32 and nRF52 boards (LilyGO T-Beam / T3S3, Heltec LoRa32 V3/V4, RAK4631 WisBlock, LilyGO T-Echo, etc.). Verify your exact board revision with `rnodeconf-rs -a`, the upstream [RNode installer](https://github.com/markqvist/RNode_Firmware#getting-started-fast), or the **RNode** tab on the [Ratspeak advanced flasher](https://ratspeak.org/flash.html).

| Radio chip family | Typical bands | Notes |
|---|---|---|
| **SX1262 / SX1268** | 868 / 915 MHz (`SX1262`), 433 MHz (`SX1268`) | Current-generation sub-GHz LoRa; lower RX power and higher link budget than SX127x. Preferred for new buys. |
| **SX1276 / SX1278** | 868 / 915 MHz (`SX1276`), 433 MHz (`SX1278`) | Mature, widely supported on older T-Beam and LoRa32 boards. |
| **LR1110** | Sub-GHz LoRa + GNSS | Used on ThinkNode M9; check exact firmware target support before buying as an RNode. |
| **SX1280** | 2.4 GHz LoRa | Higher bandwidth, shorter range; not interoperable with sub-GHz 868/915/433 MHz radios. |

:::note[Heltec RNode & rsNode]
For Heltec LoRa32 boards running public upstream RNode firmware (marked experimental by upstream), follow the [Heltec web flasher tutorial](/tutorials/webinstaller-flashing/heltec-lora32) or [`rnodeconf` tutorial](/tutorials/flashing-from-source/heltec-lora32). For Ratspeak's private-beta Heltec V3/V4 firmware, see [rsNode (Private Beta)](rsnode.md).
:::

## Pre-purchase checklist

1. **Exact board revision:** Pinouts and firmware targets differ across hardware revisions (e.g., Heltec V3 vs V4, T-Pager SX1262 vs other radio variants).
2. **Region frequency band & antenna:** Hardware band (`433`, `868`, `915`, `923` MHz) and antenna must match what is legal where you operate.
3. **Host interface:** Confirm your phone/OS supports the connection — **iOS does not support USB serial RNodes** (use BLE or Wi-Fi RNode bridge).
4. **Power & cable:** Budget for a real USB **data** cable (many bundled cables are charge-only) and a weatherproof enclosure if mounting outdoors.

## Next steps

- Flash your board in [Flashing firmware](flashing-firmware.md).
- Plan antennas, terrain, and regional limits in [Antennas, range, and power](antennas-range-and-power.md).
- Configure an RNode in Ratspeak with [LoRa and RNode](../networking/lora-and-rnode.md).
