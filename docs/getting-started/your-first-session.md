---
sidebar_label: Your first session
description: Set up Ratspeak Core and Ratspeak on desktop or mobile, create an identity, connect to the network, and send your first message.
---

# Your first session

Set up **Ratspeak Core** first, connect to the network, then open **Ratspeak** to send a message. Install [both apps](install-and-platform-setup.md) before starting. To finish the message step, you need a second device or a friend running an LXMF client.

:::tip[Fastest path]
1. Open **Ratspeak Core**, create an identity, and write down your 12-word recovery phrase.
2. In Ratspeak Core's **Network** view, turn on **Internet** and join **Ruby**, **Emerald**, or **Diamond** (or turn on **Local Network** for two devices on the same Wi-Fi).
3. Open **Ratspeak**, pick a peer in **Peers** (or start a message with a friend's LXMF address), and send a short test message.
:::

## First run on desktop

1. Open **Ratspeak Core** from Applications, Start, or your application menu.
2. Choose **Create identity**, **Restore an identity**, or **Use a hardware key** (see [Ratkey](../developers/ratkey.md)), then accept Ratspeak Core's agreement.
3. Write down your 12-word recovery phrase in order, store it offline, and check **I wrote down all 12 words.** On **Your identity**, copy your 32-character LXMF address and add an optional display name.
4. Select **Start the network**. If no messenger has connected yet, Ratspeak Core shows **Ratspeak Core is on** with **Get Ratspeak** (opens the desktop download page) and **Not now**. If you already installed Ratspeak, choose **Not now** and open **Ratspeak**.
5. Add your first connection in [Network](#add-your-first-connection) below.

Ratspeak Core stays running in the macOS menu bar or the Windows and Linux system tray and starts at login by default, so you remain reachable when you close Ratspeak.

:::warning[Protect your recovery phrase]
Anyone with your 12-word recovery phrase can restore and use your identity. Your LXMF address is safe to share; the phrase is not. A display name is public and is not unique, so confirm someone's address rather than relying on their name alone.

The recovery phrase restores **your identity only** — not your message history, contacts, or settings. To add a **PIN** or export a backup, see [Identity and backups](../ratspeak-core/identity.md).
:::

## First run on a phone or tablet

Make sure both **Ratspeak Core** and **Ratspeak** are installed first.

1. Open **Ratspeak Core** (not Ratspeak).
2. Choose **Create identity** or **Restore an identity**, and accept Ratspeak Core's agreement.
3. Allow background networking when asked:
   - **Android:** Allow notifications so the foreground-service notification (`Ratspeak Core` / `Keeping Ratspeak connected`) can show, plus Bluetooth or USB permissions if you use them. See [Android](../ratspeak-core/android.md).
   - **iPhone and iPad:** After the agreement, iOS asks to add Ratspeak Core's VPN; choose **Allow**. Ratspeak Core uses it to keep the network running in the background. See [iPhone and iPad](../ratspeak-core/iphone-and-ipad.md).
4. Write down your 12-word recovery phrase, then select **Start the network**. On iPhone and iPad, Ratspeak Core then offers **Turn on notifications** so it can show Ratspeak's message and call alerts.
5. Add your first connection in [Network](#add-your-first-connection) below, then open **Ratspeak**. On iPhone and iPad, if Ratspeak is already installed, Ratspeak Core shows **Open Ratspeak**.

## Add your first connection \{#add-your-first-connection}

Open **Network** in **Ratspeak Core** and enable the connection that matches your setup:

| Connection | What to do | What it needs |
|---|---|---|
| **Internet** | Turn on **Internet** and join **Ruby**, **Emerald**, or **Diamond**, pick a server under **Unofficial**, or choose **Add your own server**. | A route to that server, usually over the internet. |
| **Local Network** | Turn on **Local Network**. | Another Reticulum device on the same LAN or Wi-Fi, with multicast allowed. |
| **Bluetooth Peer** | Turn on **Bluetooth Peer** and allow Bluetooth permissions. **Stay on for** defaults to 30 min. | A nearby compatible peer and supported Bluetooth roles on each platform. |
| **Radio** | Turn on **Radio**, choose **Set up a radio**, pick **Bluetooth**, **USB** (not iOS), or **Wi-Fi**, select your radio, and connect. | Compatible RNode hardware and matching radio settings. |

- For two devices on the same LAN, turn on **Local Network** on both. Guest Wi-Fi and some managed networks block multicast; if discovery fails, join an internet server instead.
- On Windows, Bluetooth Peer cannot advertise yet. On Linux, it requires BlueZ with GATT server and LE advertising support.
- For LoRa, match the frequency and preset used by the peers you want to reach, and use your regional settings. Boot any handheld acting as an RNode into RNode mode. See [LoRa and RNode](../networking/lora-and-rnode.md) and [Network](../ratspeak-core/network.md).

You can turn on more than one connection at a time.

## Share your address

- In **Ratspeak**, open **Profile** to show or share your QR contact card.
- In **Ratspeak Core**, open **Identity → Share address** to share your address as text.

## See a peer and send your first message

1. In **Ratspeak Core → Network**, select **Announce** so nearby and connected peers can see your address. Have your test peer announce as well. (Radio links take longer than local-network links.)
2. Switch to **Ratspeak** and open **Peers**. A peer appears when an announce reaches your device; being connected to a server alone does not list peers until announces arrive.
3. Select your test peer and open a conversation (or start a new message and paste your friend's LXMF address directly).
4. Type a short message and send it.
5. Check the delivery status and ask your peer to reply.

**Delivered** confirms receipt by the destination. A message marked **In the Offline Inbox** has been accepted by an Offline Inbox (also called a propagation node) for later pickup; it is not confirmation that the recipient has read or received it yet. See [delivery states](../using-ratspeak/messaging-and-contacts.md#delivery-states) for details.

:::note[Keep Ratspeak Core running]
If Ratspeak Core is off and your active identity is not locked with a **PIN** or hardware key, you can still open Ratspeak with **Continue anyway** to read saved messages. New messages show `Waiting for Ratspeak Core` until you turn it back on. See [Ratspeak Core overview](../ratspeak-core/overview.md).
:::

If delivery fails, keep the message and check your connection in Ratspeak Core before retrying. Creating a new identity does not fix a connection problem.

## Save your peer as a contact

Open your peer's details in **Ratspeak** and add them to **Contacts**. Saved contacts stay available after their announce fades from **Peers**. Saving a contact does not make an offline peer reachable.

## Next steps

- Learn the five sections of Ratspeak Core in [Ratspeak Core overview](../ratspeak-core/overview.md).
- Configure connections, discovery, and radios in [Network](../ratspeak-core/network.md).
- Read [Messaging and contacts](../using-ratspeak/messaging-and-contacts.md) for attachments, delivery modes, and contacts.
- Set a **PIN** and back up your profile in [Identity and backups](../ratspeak-core/identity.md).
