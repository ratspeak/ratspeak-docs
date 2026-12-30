---
sidebar_position: 2.5
sidebar_label: Handheld use and recovery
description: Daily use, messaging, stamps, SD folders, and factory recovery for Ratspeak Handheld v2.4.0 on T-Deck Plus, T-Pager, Cardputer Adv, and ThinkNode M9.
---

# Handheld use and recovery

This guide covers **Ratspeak Handheld v2.4.0 beta** on T-Deck Plus, T-Pager (SX1262),
Cardputer Adv and ThinkNode M9. Cardputer needs Cap LoRa-1262 for LoRa.
Use Standalone mode to send encrypted messages over LoRa or WiFi without a phone.

For installation and backups, see [Flashing firmware](./flashing-firmware.md).
Device controls are covered in the [T-Deck Plus](t-deck-plus.md),
[T-Pager](t-pager.md), [Cardputer Adv](cardputer-adv.md), and [ThinkNode M9](thinknode-m9.md) guides.

## Sending and reading messages

Open a peer or contact to start a conversation. Messages are saved before sending.
If a save fails, your text stays in the composer; check the displayed error before
trying again.

| Status | Meaning |
| --- | --- |
| `queued` / `sending` | Waiting to send, or sending is in progress. |
| `stamping` | The device is making a stamp the recipient or Offline Inbox asks for. |
| `sent` | Transmission has started; receipt is not yet confirmed. |
| `delivered` | The recipient confirmed delivery. This is not a read receipt. |
| `unconfirmed` | No delivery confirmation arrived in time. The recipient may still have received it. |
| `failed` | The send could not complete. Check the connection and any displayed error before resending. |
| `not sent` | You stopped the send with **Stop sending**. **Retry delivery** sends it again. |
| `in inbox` | An Offline Inbox accepted the message. The recipient collects it later. |

The chat list shows the same statuses in capitals, such as **IN INBOX**.

**Retry delivery** in a message's actions sends a text or voice message again
after it failed, stayed unconfirmed, or was stopped. A brief failure to refresh a
delivery status keeps its last known label. If the problem persists, a separate
retry action appears outside the message bubble.

Use the chat list's navigation arrows to move through conversations. Previews
update automatically; recently opened conversations reuse their loaded history.

Inside a conversation, scroll to read earlier messages. On T-Deck, T-Pager and
M9, continuing past the top or bottom loads the next part of the history. T-Deck
also supports swiping at the edge. **Read full** opens a long message.

- On T-Deck, touch and hold a message to open its actions. Tap a voice clip's
  playback control to play or pause it.
- On T-Pager, turn the wheel to select messages, then click or press Enter to
  open the selected message or play/pause its audio. **M** opens message actions.
- On Cardputer and M9, use up/down to select messages and Enter to open the
  selection. Cardputer uses **Fn+up/down**; **M** opens message actions.

Back dismisses message selection before leaving the conversation. Opening a
conversation starts at its newest messages without a preselected message.
New messages leave your place in older history intact while you are reading.

## Voice messages

T-Deck, T-Pager, and Cardputer Adv can record and play short voice clips. Open
**Voice message** in a Direct conversation; on Cardputer, **Ctrl+V** opens the
recorder. On Pager, turn the wheel down from the composer to reach Voice or Send,
then click to activate the selected control. Select **Record**, then **Stop** when finished, up to 15 seconds.
Preview the clip before selecting **Send**, or delete it and record again.
Sending returns to the conversation, where its delivery status is shown.

Unsent clips are temporary and are removed when you close the conversation.
Playback controls show elapsed and total time. Adjust **Settings → Voice Messages →
Playback volume** for the speaker.

**Max voice messages** limits retained audio on internal storage, from 1 to 50,
with a default of 2. Reaching the limit removes the oldest audio while keeping
its message in chat with an **Audio removed** label. SD-card audio has no
clip-count limit, but still needs available storage.

The accompanying Ratspeak app selects compact Codec2 700C recordings when it
has received or cached the handheld's no-compression announce. Announce from the
handheld before recording in the app. If the recipient's capability is unknown,
the app uses Opus, which these handhelds cannot play. Existing recordings retain
their original format. ThinkNode M9 has no supported audio hardware. Live
handheld calls and Hub/channel access are unavailable in this release.

## Offline Inbox

An Offline Inbox holds messages while the recipient is away, until they collect
them. In **Settings → Offline Inbox**, turn **Offline Inbox** on to send through
one and to collect messages held for you. It is off by default.

- **Inbox pick AUTO** chooses a usable discovered inbox, preferring WiFi/TCP
  when available.
- **Inbox pick MANUAL** offers address entry or a list of discovered inboxes. The
  chosen address stays pinned while it is offline, and is kept through AUTO, OFF,
  and restarts. Use **Choose / replace inbox** or **Clear manual inbox** to change it.
- **Delivery AUTO: direct first** tries direct delivery first and uses the inbox after a
  network failure. **ALWAYS: Offline Inbox only** (**ALWAYS: inbox only** on
  Cardputer) sends every message through the selected inbox. If that inbox can't
  be reached, the message shows **INBOX UNAVAILABLE**.
- **Sync now** collects your messages. Automatic checks run about every five
  minutes on WiFi/TCP and every thirty minutes on LoRa.

**IN INBOX** means the Offline Inbox accepted the message; it does not mean the
recipient has received it. A message keeps the delivery choice it was created
with, even if settings change. Turning Offline Inbox off pauses pending inbox
work. Downloaded messages are saved on the device before the inbox is asked to
delete them. An inbox reply that is too large for the device, or compressed,
shows **REPLY UNSUPPORTED** and leaves the messages in the inbox.

### Stamps for the inbox

Each Offline Inbox asks senders for a [stamp](../concepts/stamps-ingress-and-blackholes.md#how-stamps-work)
at a cost it sets, 22.5 by default. Before a message goes to an
inbox, the handheld makes that stamp and the message shows **stamping**. At
22.5 this takes about a minute on average, and each step up in cost doubles the
work.

- **Message actions** shows how long the stamp has been working, such as
  **Stamping for the Offline Inbox · 0:42 so far**.
- **Stop sending** ends the work and keeps the message as **NOT SENT**.
  **Retry delivery** sends it again.
- Each stamp has a time limit that grows with the cost, from 10 to 30 minutes.
  A stamp that isn't found in time shows **STAMP FAILED**; Retry delivery starts again.

## Message dates

The clock can sync through WiFi or GPS where the hardware is fitted and time
sync is enabled. Set your timezone in Settings to display local time. GPS
reception can take longer indoors.

Before the clock syncs, sent messages can appear dated near January 1970 in other
clients. Once it syncs, new messages get the correct date; messages already sent
keep their original timestamps.

## Discovering peers

The Peers screen uses one continuous list. Scroll to browse it; incoming updates
keep the selected peer in place. Open a peer to save it as a contact or send a
message.

## Network and radio settings

New and reset radio settings use **Medium Fast**: **250 kHz** bandwidth,
**SF9**, **4/5** coding rate (`5` in RNode configuration), **17 dBm** TX power,
and **18-symbol** preamble. Saved settings are retained.

| Region preset | Default center frequency | Frequency in Hz |
|---|---|---|
| Americas | 915.000 MHz | `915000000` |
| Europe (EU868) | **868.000 MHz** | `868000000` |
| Australia | 915.000 MHz | `915000000` |
| Asia | 923.000 MHz | `923000000` |

Region and link presets are separate: choosing a region restores its default
frequency; choosing Medium Fast or another link preset leaves frequency unchanged.
A custom saved frequency takes precedence over the regional default. In RNode
mode, the connected host client controls the radio settings.

For LoRa, match the other device's frequency, bandwidth, spreading factor, coding
rate, and preamble. Choose a region suited to your hardware and location, and
follow your local radio regulations for frequency, transmit power and duty cycle;
presets do not limit power or airtime for your region. See
[LoRa radio settings](../networking/lora-and-rnode.md) for presets and tuning.

For WiFi, join a network and configure a TCP peer, or enable LAN discovery to find
nearby nodes. A local hotspot is also available; it does not provide internet
access. WiFi client and hotspot modes are alternatives.

**Auto Announce** can be set to **OFF**, or 30–360 minutes in five-minute steps.
Manual **Announce** remains available when automatic announcements are off.

Announces, path requests, and links carry the [stamps](../concepts/stamps-ingress-and-blackholes.md#how-stamps-work)
that Reticulum 1.6.2 networks ask for. The device makes its announce stamp once
and keeps it. Installing or updating with the
[web flasher](https://ratspeak.org/flash.html#handhelds) makes it in your browser,
usually in a few seconds, so the first announce goes out right away; your private
key stays on the device. Installed another way, such as with esptool or
Launcher, the device makes the stamp itself and holds its first announce until
it is ready, which takes several minutes. **Settings → Identity → Stamps** shows **Finding** or
**Ready**.

Link keys are made so a device can't be recognized from them. Keys and
encryption draw on a strong source of randomness, even with WiFi off.

Wait for settings to finish saving and follow any restart prompt. Standalone
uses LoRa and WiFi; USB/BLE radio connections use **RNode** mode on T-Deck,
T-Pager and Cardputer. M9 has no RNode image in v2.4.0.

## Storage and SD cards \{#internal-flash-sd-copies-and-deletion}
An SD card is optional for messaging. Identity and settings are stored in internal
flash, so copying the SD card alone is not a complete backup. Follow the
[backup instructions](./flashing-firmware.md#back-up-an-existing-handheld)
before replacing firmware or erasing a device.

In **Settings → Storage**, **Initialize & Restart** prepares Ratspeak's files
on the card. Ratspeak keeps its SD data in one folder per board: `/ratdeck` on
T-Deck, `/ratpager` on T-Pager, `/ratcom` on Cardputer, and `/m9` on M9. The SD
erase action removes that folder. Deleting the folder, on the device or from a
computer, clears the messages and voice clips stored on the card. The identity,
settings, and contacts live in the device, not on the card, so they stay. Check
the confirmation before proceeding. Internal data remains and may be copied
back to the card later. To remove a conversation, delete it from Chats.

Wait for saves or deletions to finish before switching off or removing the card.
If a read or deletion fails, keep the data intact and retry before considering a
reset.

### Message history \{#message-history}
Internal storage keeps the newest messages. When it runs low, the oldest
messages are removed across all conversations; messages still being sent and
drafts are kept. The device shows a notice the first time this happens.

To retain more history, use an SD card for messages: turn on **Settings →
Storage → SD Message Store**; Cardputer uses an inserted card automatically.
Messages successfully saved to the card remain there while internal storage
keeps recent copies. Check storage errors and available space; inserting a card
cannot recover messages already discarded from internal storage. If the card
is missing, internal storage keeps rolling. History already saved on that card
becomes available when you reinsert it.

**Settings → Storage** shows internal usage and whether history is complete on
the card or rolling.

## Restart, erase and recovery

Use the device's restart or shutdown controls when available so pending saves can
finish. Turning off the screen on Cardputer does not shut it down.

**Erase Device / Factory Reset** deletes Ratspeak's data from the device, and
Ratspeak's SD folder if a card is inserted. It clears only Ratspeak's own data:
on a device set up with bmorcelli's Launcher, Launcher's settings, saved WiFi,
and other apps' data stay. On 2.3.x under Launcher, a factory reset also clears
Launcher's settings, so delete the board's SD folder instead, or update to 2.4.0
first. Check the confirmation screen and keep power connected until it finishes.

If power is lost during a reset, the device opens **Reset recovery**:

- Press **R** to review what will be erased, then **Enter** to confirm.
- Press **B** to go back, or **X** to restart with the reset still pending.
- Reinsert the SD card if the interrupted reset included it.

For other startup problems, note the error and check power and the SD card.
[Download mode](./flashing-firmware.md#recovery-download-mode) lets you restore a
full backup or reinstall firmware. A factory erase clears internal data; a
compatible web update can preserve it. Back up before a recovery operation that
changes firmware or storage, and do not erase as the first troubleshooting step.
