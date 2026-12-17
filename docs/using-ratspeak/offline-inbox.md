---
sidebar_label: Offline Inbox
description: Choose an Offline Inbox mode, check for waiting messages, configure stamp protection, and find Offline Inbox hosting in Ratspeak Core.
---

# Offline Inbox

An **Offline Inbox** (also called a propagation node) holds encrypted messages while a recipient is offline and hands them over when the recipient reconnects.

The inbox stores sealed, recipient-encrypted messages; it cannot read their contents, though it can observe timing, sizes, and which clients sync with it.

## When you need it

- **Both online right now:** You don't need an Offline Inbox — Ratspeak delivers directly.
- **Recipient offline (or radio powered down):** With Automatic sending enabled, Ratspeak tries live delivery first and then hands the encrypted message to your Offline Inbox if live delivery reaches a terminal failure.

:::note["In the Offline Inbox" ≠ delivered to the recipient]
The envelope mark confirms the Offline Inbox accepted your encrypted message. It does not confirm the recipient has come online and fetched it.
:::

## Choosing a mode

Open **Settings → Offline Inbox** in Ratspeak and choose a mode:

| Mode | Behavior |
|---|---|
| **Off** | Stops Offline Inbox checks, blocks new inbox syncs, and prevents automatic Offline Inbox sends. |
| **Automatic** | Picks a reachable inbox. With **Prefer Ratspeak inboxes** on, bundled Ratspeak inboxes win once Ratspeak has live path evidence for them; otherwise it falls back to inboxes discovered on the network. |
| **Manual** | Pins a specific 32-character inbox address. Pick one under **Inboxes nearby** (**Use**) or paste an address under **Inbox address**. |

## Checking and retrying messages

- Select **Check now** on the active inbox card to ask the inbox for waiting mail immediately.
- If a download is paused or deferred, read the status reason shown on the card.
- **Retry waiting messages** retries messages that could not previously be accepted; it cannot reach an inbox with no path.

## Stamps

Each Offline Inbox asks senders for a [stamp](../concepts/stamps-ingress-and-blackholes.md#how-stamps-work), a small proof of work at a cost the inbox sets. Before handing a message to an inbox, Ratspeak makes that stamp; the message shows **Sending** (with indicator title `Sending, preparing a stamp for the Offline Inbox`) meanwhile. A phone or computer makes it quickly. Each step up in cost doubles the work, so an inbox with a high cost takes longer, and much longer on a [handheld](../hardware/handheld-guide.md#offline-inbox).

Under **Settings → Offline Inbox → Stamp protection**, turn on **Require stamps** (off by default) to ask people who message you directly to stamp their messages too. Set that cost with **Required work**: **Off**, **Cost 8**, **Cost 12**, or **Cost 16**.

## Hosting an Offline Inbox

Offline Inbox hosting lives in **Ratspeak Core → Hosting → Offline Inbox** (or follow the **Host an Offline Inbox** link in **Ratspeak → Settings → Offline Inbox**).

There you can configure **Stamp cost** (13–26, default **22.5**) and, with Developer mode enabled, **Stamp tolerance** (0–6, default **3**). See [Ratspeak Core hosting](../ratspeak-core/hosting.md) for setup details. For dedicated 24/7 server hosting, run [`lxmd-rs`](../deployment/offline-inbox-lxmd.md).

## Next steps

- Understand message delivery marks in [Messaging and contacts](messaging-and-contacts.md#delivery-states).
- Run a dedicated headless inbox with [Offline Inbox (`lxmd-rs`)](../deployment/offline-inbox-lxmd.md).
