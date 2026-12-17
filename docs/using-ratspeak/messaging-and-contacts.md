---
sidebar_label: Messaging & contacts
description: Send private end-to-end encrypted LXMF messages, attachments, and paper messages, and manage your contacts.
---

# Messaging and contacts

Use **Messages** for private end-to-end encrypted LXMF conversations and **Contacts** for your local address book. For shared hub rooms, see [Channels](channels.md); for audio clips and live calls, see [Voice messages & calls](voice-and-calls.md).

## Sending a message

1. Open **Messages** and tap an existing conversation, or choose **New message** and pick a contact or paste a 32-character LXMF address into **Name or LXMF address**.
2. Faster option: open **Peers**, tap any discovered peer, and select **Message**.
3. Type your message and press **Send** (supports bold, lists, code, links, and spoilers; see [Formatting messages](formatting-messages.md)).

If **Ratspeak Core** is off, you can choose **Continue anyway** (unless your identity is locked) to read saved messages. New messages you send wait with `Waiting for Ratspeak Core` until you turn **Ratspeak Core** back on.

## Conversations

- Conversations sort most-recent first and show the contact name (or address), a one-line preview, time, and unread count. Delivery marks appear inside a conversation.
- Right-click or long-press any message to react, **Reply**, **Copy**, or **Select** (to delete locally — deleting removes messages from this device only; messages still sending cannot be selected).
- Right-click or long-press a conversation row to **Mute** / **Unmute** (crossed-out bell; still receives messages without notifications or unread badge count) or **Delete…** (**Remove from List** hides the thread without deleting messages; **Delete All Messages** erases local history).
- **Multiple threads with one person:** Choose **Conversation options → New conversation** to start a named side thread shown as a chip beneath the header (**Main** is shared with every client).

## Attachments

Tap **Attach** (**File or image** on desktop; **Camera**, **Video**, **Photos**, or **File** on Android; system picker on iOS). For supported photos, the **Photo size** dialog lets you shrink images before sending over slow links.

Ratspeak defaults to a **1 MB** incoming message and attachment limit (**Settings → General → Limit incoming messages to 1 MB**). Keep files small over LoRa or Offline Inbox links — a file passing your sending check can still exceed the recipient's or the Offline Inbox's limit.

## Delivery states \{#delivery-states}
Every outgoing message displays a mark reporting its observable delivery state:

| Mark | State | Meaning & action |
|---|---|---|
| Clock | **Sending** | Preparing, routing, or transmitting. |
| One check | **Sent** | Left your node; awaiting delivery proof. |
| Two checks | **Delivered** | Authenticated delivery proof received from the recipient's destination. |
| Envelope | **In the Offline Inbox** | Accepted by an Offline Inbox for later pickup (not proof the recipient fetched it yet). |
| Hourglass | **Waiting to send** | Network unavailable; retries automatically for up to 24 hours (**Try now** / **Stop trying**). |
| Cross | **Sending cancelled** | Local delivery work stopped (cannot recall packets already transmitted). |
| — | **Rejected** | The recipient rejected the message. |
| Exclamation | **Not delivered** | Delivery failed; tap for **Retry…** or **Show in Activity** (opens [Ratspeak Core → Activity](../ratspeak-core/activity.md)). |

While Ratspeak prepares a proof-of-work stamp, the sending indicator's title reads `Sending, preparing a stamp` for direct delivery, or `Sending, preparing a stamp for the Offline Inbox` for Offline Inbox delivery. Detailed stamp events appear in [Ratspeak Core → Activity](../ratspeak-core/activity.md).

If **Ratspeak Core** is off when you send a message, the message waits with `Waiting for Ratspeak Core` until **Ratspeak Core** starts.

### Automatic delivery & LXMF modes

By default, **Automatic** tries live delivery first (Direct for attachments/games; Opportunistic for short text when recipient key info is known). If live delivery hits a terminal failure and an [Offline Inbox](offline-inbox.md) is reachable, Automatic retries once by storing the encrypted message there.

To pick a mode for one message, hold **Send**:

- **Direct:** Encrypted live link with confirmation (best for online peers or larger messages).
- **Opportunistic:** Single-packet send without link setup (lightweight on slow radios; bounded single-packet size including stamps/fields).
- **Offline Inbox:** Hand directly to your Offline Inbox, which holds it until the recipient collects it.
- **Paper:** Generate a QR code / `lxm://` link for manual handoff.

With **Keep trying to send** on (**Settings → General**, default on), messages waiting on the network queue in order per recipient for up to 24 hours.

## Searching your messages

The search box at the top of **Messages** searches your active identity's local SQLite history on-device — nothing leaves your device.

## Contacts and identicons

Open **Contacts** to view saved peers (**Message**, **Call**, **Rename**, **Remove from contacts**). Add contacts in three ways:

- **From Peers:** Open a peer's details and select **Add to contacts**.
- **From a conversation:** Open **Conversation options → Add contact**.
- **Manually (`+`):** Enter their **LXMF address** (if you paste their identity hash instead and Ratspeak has heard them, it resolves their LXMF address automatically) or scan/paste their **QR contact card**.

Names are strictly local to your device. Identicon avatars help recognize an address visually, but are **not** cryptographic proof — always verify the **full 32-character LXMF address** through a trusted channel before sensitive conversations.

## Paper messages \{#paper-messages}
A **paper message** is an encrypted LXMF message encoded as a QR code or `lxm://` link for air-gapped or out-of-band handoff (no attachments). Hold **Send → Paper** to generate one; open the message's menu later for **Show QR code** or **Copy paper link**.

To receive one, scan the QR or open the link (or enable **Settings → General → Paper messages** to add **Open a paper message** under **New message**). Only the intended recipient can decrypt it.

## Next steps

- Style messages with Markdown in [Formatting messages](formatting-messages.md).
- Join shared rooms in [Channels](channels.md) or send audio in [Voice messages & calls](voice-and-calls.md).
- Configure store-and-forward in [Offline Inbox](offline-inbox.md).
