---
sidebar_label: Offline Inbox
description: Use, choose, and host an Offline Inbox, which holds encrypted messages in Ratspeak until the recipient collects them.
---

# Offline Inbox

An **Offline Inbox** holds encrypted messages while a recipient is offline and hands them over when the recipient reconnects. (In LXMF terms, it is a propagation node.)

The inbox stores sealed, recipient-encrypted messages; it cannot read their contents, though it can observe timing, sizes, and which clients sync with it.

## When you need it

- **Both online right now:** You don't need an Offline Inbox — Ratspeak delivers directly.
- **Recipient offline (or radio powered down):** With Automatic sending enabled, Ratspeak tries live delivery first and then hands the encrypted message to your Offline Inbox if live delivery reaches a terminal failure.

:::note["In the Offline Inbox" ≠ delivered to the recipient]
The envelope mark confirms the Offline Inbox accepted your encrypted message. It does not confirm the recipient has come online and fetched it.
:::

## Choosing a mode

Open **Settings → Offline Inbox** and set **Use an Offline Inbox**:

| Mode | Behavior |
|---|---|
| **Automatic** | Picks a reachable inbox. With **Prefer Ratspeak inboxes** on, bundled Ratspeak inboxes win once Ratspeak has live path evidence for them; otherwise it falls back to inboxes discovered on the network. |
| **Manual** | Pins a specific 32-character inbox address. Pick one under **Inboxes nearby** (**Use**) or paste an address under **Inbox address**. |
| **Off** | Stops Offline Inbox checks, blocks new inbox syncs, and prevents automatic Offline Inbox sends. |

## Checking and retrying messages

- Select **Check now** on the active inbox card to ask the inbox for waiting mail immediately.
- If a download is paused or deferred, read the status reason shown on the card.
- **Retry waiting messages** retries messages that could not previously be accepted; it cannot reach an inbox with no path.

## Stamps

Each Offline Inbox asks senders for a [stamp](../concepts/stamps-ingress-and-blackholes.md#how-stamps-work), a small proof of work at a cost the inbox sets. Before handing a message to an inbox, Ratspeak makes that stamp; the message shows **Sending** meanwhile. A phone or computer makes it quickly. Each step up in cost doubles the work, so an inbox with a high cost takes longer, and much longer on a [handheld](../hardware/handheld-guide.md#offline-inbox).

**Stamp protection → Require stamps** (off by default) asks people who message you to stamp their messages too; **Required work** sets that cost.

## Hosting an Offline Inbox in the app

**Settings → Offline Inbox → Host an inbox → Host an Offline Inbox** lets your device hold other people's encrypted offline messages.

- Unavailable for desktop hardware-key (YubiKey) identities.
- Wait for the hosting status to show ready before relying on it.
- **Stamp cost** sets the work senders do before your inbox stores a message.
- Turning hosting off stops serving new requests; it does not erase already-stored messages.
- Prefer an always-on desktop over a phone, since mobile OS battery management stops background services. For dedicated 24/7 server hosting, run [`lxmd-rs`](../deployment/offline-inbox-lxmd.md).

## Next steps

- Understand message delivery marks in [Messaging and contacts](messaging-and-contacts.md#delivery-states).
- Run a dedicated headless inbox with [Offline Inbox (`lxmd-rs`)](../deployment/offline-inbox-lxmd.md).
