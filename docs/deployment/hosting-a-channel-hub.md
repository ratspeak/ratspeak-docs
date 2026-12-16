---
sidebar_label: Hosting a channel hub
description: Enable, configure, and moderate a Ratspeak Channel Hub from the desktop app.
---

# Hosting a channel hub

Channel hosting runs inside the **desktop Ratspeak app** (not `rnsd-rs`). Keep the host awake and connected over an interface participants can reach.

:::warning[Hub trust boundary]
A channel hub terminates participants' links and **can read every message it forwards**. Tell participants who operates the hub and what moderation rules apply. Private channels, invitations, and join keys restrict admission — they do not provide end-to-end encryption between participants.
:::

## Start hosting

1. Open **Settings → General → Channels** and turn on **Channel hosting** (reveals hosting controls without starting the hub yet).
2. Open **Channels → Your hub** to open **Hub administration**.
3. Under **Settings**, set **Hub name**, **Welcome & guidance**, announce schedule, and **Recent activity** retention.
4. Select **Start hosting** and wait for **Hosting** (**Waiting for network** means the app has no ready network path yet).
5. Copy the **Hub address** and share it with participants (client instructions live in [Channels](../using-ratspeak/channels.md)).

## Create and manage channels

In **Hub administration → Channels → Create channel**, pick a name (channel names cannot be renamed later), topic, and policies:

| Control | Effect |
|---|---|
| **Private channel** | Hides the channel from non-members and non-operators |
| **Invite only** | Requires an active invitation or reconnect lease (unless hub/channel operator) |
| **Moderated posting** | Restricts posting to operators and identities granted voice |
| **Members post** | Rejects room messages from non-members |
| **Operator topics** | Restricts topic edits to hub/channel operators |
| **Join key** | Requires an 8–128 UTF-8 byte key (no whitespace) on admission; stored verify-only and cannot be recovered |

- Replacing a join key applies to new admissions (including reconnect leases) without kicking existing live members.
- Use **People → Manage access** or the **Access** tab to grant/revoke operator or posting roles, issue/revoke invitations, kick live members, or apply channel/hub bans. Always verify the target identity hash, not just a display name.
- **Register** saves a channel's policy and access records across restarts; **Unregister** converts it back to live-only (disappears once empty).

## Persistence, Recent activity & restarts

- The hub persists configuration and registered channel/access policy — it does **not** archive or replay missed conversation history to offline participants.
- **Recent activity** (off by default; 1, 6, 12, or 24 hours, bounded by count/size) holds optional in-memory moderation excerpts and clears on restart.
- Saving hub settings while running briefly restarts the hub and drops live links. Back up the desktop app profile (after quitting Ratspeak completely) to preserve your hub identity and registered channel policy.

## When hosting fails

- **Waiting for network:** Confirm at least one active connection in **Network** and an unlocked identity.
- **No one can find it:** Verify the hub address, announce schedule, and that an external client actually has a Reticulum path to your host.
- **Changes waiting to be saved:** Leave the warning open, check disk/storage health, and refresh to confirm persistence before restarting.
