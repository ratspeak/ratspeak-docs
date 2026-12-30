---
sidebar_position: 1
sidebar_label: Heltec LoRa32
description: Install RNode firmware on a Heltec LoRa32 from Chrome or Edge over USB, and use it as a LoRa radio for Ratspeak.
---

# Flash RNode on Heltec LoRa32

Turn a Heltec LoRa32 into a LoRa radio for Ratspeak or any other Reticulum app. This installs the [upstream RNode firmware](https://github.com/markqvist/RNode_Firmware), which marks its Heltec support as experimental.

## 1. Get ready

- Use Chrome or Edge on a computer, and a USB data cable.
- Attach the LoRa antenna. Transmitting without one can damage the radio.
- Check which version you have: V2, V3, or V4. Each needs its own firmware.

## 2. Choose your board

Open the [RNode tab of the web flasher](https://ratspeak.org/flash.html#rnode), pick your board, then its **Band**. Most boards sold for 868 or 915 MHz use **850–950 MHz**.

![Web flasher RNode tab with Heltec LoRa32 v3 and the 850–950 MHz band selected](./img/flasher-heltec.png)

If your exact version isn't listed, don't pick a similar one.

## 3. Flash it

1. Plug in the board, click **Connect**, and choose its port.
2. Click **Flash**. This replaces whatever is on the board.
3. Leave the cable in and the tab open until it says **RNode ready**.

**The board isn't listed:** hold **USER/PRG**, press and release **RST**, then let go of **USER/PRG**. Click **Connect** again.

**It shows Finish Setup:** press **RST**, click **Finish Setup**, and choose the port that appears.

**RNode setup needs attention:** open **Repair & inspect tools** and choose **Repair RNode setup**.

:::note
The web flasher gives the RNode an unsigned device identity. If you need a signed one, use [`rnodeconf`](/tutorials/flashing-from-source/heltec-lora32). It has nothing to do with your Ratspeak identity.
:::

## 4. Use it with Ratspeak

Close the flasher tab, then [add the RNode in Ratspeak Core](/docs/networking/lora-and-rnode). Use the same radio settings as the people you want to reach.
