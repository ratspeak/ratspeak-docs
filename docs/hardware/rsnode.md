---
sidebar_label: rsNode (Private Beta)
description: rsNode firmware overview, stamps, and the highest message stamp cost setting (private beta access).
---

# rsNode (Private Beta)

:::note[Private beta]
rsNode is currently in **private beta**. Beta testers install it from the **rsNode** tab of the [web flasher](https://ratspeak.org/flash.html) and read the full guide at **[ratspeak.org/rsnode.html](https://ratspeak.org/rsnode.html)** using the same beta password. To request a beta password, email [mail@ratspeak.org](mailto:mail@ratspeak.org).
:::

rsNode is firmware for LoRa boards, including the **Heltec V3**, and the **Heltec V4** in its R2, R8, and R8 TFT variants. A board running rsNode operates in one of two roles:

- **Radio for an app:** Used by Ratspeak or another Reticulum client over USB, Bluetooth, or Wi-Fi.
- **Repeater:** Relays Reticulum traffic over LoRa on its own, with optional TCP links over Wi-Fi.

## Stamps

rsNode 1.2.0 follows Reticulum 1.6.2's [stamps](../concepts/stamps-ingress-and-blackholes.md#how-stamps-work):

- A Repeater passes on stamped announces and path requests.
- The node makes its own announce stamps on first start, which takes several minutes, and announces once they are ready. They are kept across restarts.
- Links to the node ask the standard costs: 3.25 for messages and 12.5 for management.
- A message link closes after 20 minutes without messages.

**Highest message stamp cost** sets the most work the node puts into a stamp when it replies to an app that asks for one, from 8 to 20. The default of 20 answers NomadNet and other apps that ask for a stamp. Set it in the web flasher's rsNode settings, in a settings message to the node, or with rsnode-client. Managing a node on 1.2.0 needs the new rsnode-client, available on request.

For publicly released Heltec RNode flashing today, see [Flash upstream RNode on Heltec LoRa32](/tutorials/webinstaller-flashing/heltec-lora32) or [Buying guide & boards](rnode-and-supported-boards.md).
