---
sidebar_position: 2
sidebar_label: LilyGO T-Deck Plus
description: Install or update Ratspeak Handheld on a LilyGO T-Deck Plus from Chrome or Edge over USB.
---

# Flash Ratspeak Handheld on T-Deck Plus

Install or update [Ratspeak Handheld](/docs/hardware/t-deck-plus) from your browser.

## 1. Get ready

- Use Chrome or Edge on a computer, and a USB data cable.
- Attach the LoRa antenna. Transmitting without one can damage the radio.
- If the T-Deck already has messages or an identity you want to keep, [back it up](/docs/hardware/flashing-firmware#back-up-an-existing-handheld).

## 2. Choose the firmware

Open the [web flasher](https://ratspeak.org/flash.html?device=tdeck) with **T-Deck Plus** selected, and pick one:

- **Messenger & radio:** both of the options below. Pick one each time the T-Deck starts.
- **Messenger only:** send and read messages on the T-Deck itself.
- **Radio for phone or computer:** use its LoRa radio with Ratspeak over USB or Bluetooth.

![Web flasher with T-Deck Plus and Messenger & radio selected](./img/flasher-tdeck.png)

If the T-Deck already runs Ratspeak Handheld, the flasher updates the option you have. Picking a different one erases the T-Deck.

## 3. Flash it

1. Plug in the T-Deck, click **Connect**, and choose its port.
2. Click **Flash**. Leave the cable in and the tab open.
3. Wait for the flasher to finish. It restarts the T-Deck and shows **Finding stamps…** for a few seconds. If it shows **Finish stamps**, click it and choose the port again.

**The T-Deck isn't listed:** switch it off, hold the trackball button, switch it on, and let go after a few seconds. The screen stays black. Then click **Connect** again.

**It asks to erase:** updates keep your data, but a different or unrecognized firmware needs a fresh install. **Cancel** writes nothing.

## 4. Check it

With **Messenger & radio**, pick **Standalone** at startup to use the messenger. Set your name, timezone, and radio settings, then send a message to someone nearby. **Settings → Identity → Stamps** should say **Ready**.

As a radio, [add it to Ratspeak Core as an RNode](/docs/networking/lora-and-rnode).

More: [Handheld guide](/docs/hardware/handheld-guide) · [Recovery and other install methods](/docs/hardware/flashing-firmware)
