---
sidebar_label: Offline Inbox
description: Configure store-and-forward LXMF propagation nodes (Offline Inbox) in Ratspeak.
---

# Offline Inbox

**Offline Inbox** is Ratspeak's name for **LXMF propagation nodes** — encrypted store-and-forward servers that hold messages while a recipient is offline and hand them over when the recipient reconnects.

The inbox node stores sealed, recipient-encrypted LXMF messages; it cannot read plaintext contents, though it can observe timing, sizes, and which clients sync with it.

## When you need it

- **Both online right now:** You don't need an Offline Inbox — Ratspeak delivers directly.
- **Recipient offline (or radio powered down):** With Automatic sending enabled, Ratspeak tries live delivery first and then hands the encrypted message to your Offline Inbox if live delivery reaches a terminal failure.

:::note["In the Offline Inbox" ≠ delivered to the recipient]
The envelope mark confirms the **propagation node** accepted your encrypted message. It does not confirm the recipient has come online and fetched it.
:::

## Choosing a mode

Open **Settings → Offline Inbox** and set **Use an Offline Inbox**:

| Mode | Behavior |
|---|---|
| **Automatic** | Picks a reachable propagation node. With **Prefer Ratspeak inboxes** on, bundled Ratspeak inboxes win once Ratspeak has live path evidence for them; otherwise it falls back to discovered mesh nodes. |
| **Manual** | Pins a specific 32-character propagation-node destination hash. Pick one under **Inboxes nearby** (**Use**) or paste an address under **Inbox address**. |
| **Off** | Stops Offline Inbox checks, blocks new inbox syncs, and prevents automatic Offline Inbox sends. |

## Checking and retrying messages

- Select **Check now** on the active inbox card to ask the node for waiting mail immediately.
- If a download is paused or deferred, read the status reason shown on the card.
- **Retry waiting messages** retries messages that could not previously be accepted; it cannot reach a node with no path.

## Hosting an Offline Inbox in the app

**Settings → Offline Inbox → Host an inbox → Host an Offline Inbox** lets your device act as a propagation node for other people's encrypted offline messages.

- Unavailable for desktop hardware-key (YubiKey) identities.
- Wait for the hosting status to show ready before relying on it.
- Turning hosting off stops serving new requests; it does not erase already-stored messages.
- Prefer an always-on desktop over a phone, since mobile OS battery management stops background services. For dedicated 24/7 server hosting, run [`lxmd-rs`](../deployment/offline-inbox-lxmd.md).

## Next steps

- Understand message delivery marks in [Messaging and contacts](messaging-and-contacts.md#delivery-states).
- Deploy a dedicated headless propagation node in [Offline Inbox (`lxmd-rs`)](../deployment/offline-inbox-lxmd.md).
