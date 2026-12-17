---
sidebar_label: Hosting
description: Host TCP or Backbone servers, a channel hub, an Offline Inbox, and Phone access in Ratspeak Core.
---

# Hosting

Open **Hosting** in Ratspeak Core to run network services from your device. Keep the host powered on and connected so other devices can reach it. For always-on servers without a window, see [Headless servers](./headless.md).

## Platform availability

| Feature | Desktop | Android | iPhone and iPad |
|---|---|---|---|
| **Servers** | Standard TCP and Backbone | Standard TCP | Not available |
| **Channel hub** | Available | Not available | Not available |
| **Offline Inbox** | Software identities only | Available | Not available |
| **Phone access** | Available | Not available | Not available |

## Servers

Use **Servers** to accept incoming connections from other devices. (Not available on iOS Ratspeak Core.)

Choose **Add a server** and pick **Standard TCP** (or **Backbone** on desktop). Configure the server using these options:

- **Show in discovery** — Advertise the server in network discovery. Ratspeak Core keeps a fixed transport identity automatically whenever any enabled interface is discoverable.
- **Address others use** — The public hostname or IP address other users connect to.
- **Share access in discovery** — Include connection access details when advertising in discovery.
- **Private network** — Restrict access to a private network.

If you accept connections from the internet, check firewall and router port-forwarding rules. See [Running servers](../deployment/overview.md) and [Hardening, firewalls, and anti-flood](../deployment/hardening-firewalls-and-anti-flood.md).

## Channel hub

**Channel hub** is available on desktop only. Turn on **Channel hosting** to host Channels on your computer.

A channel hub forwards messages between participants and can read every message it forwards. See [Hosting a channel hub](../deployment/hosting-a-channel-hub.md) for setup, administration, and moderation.

## Offline Inbox

An **Offline Inbox** (also called a propagation node) stores sealed LXMF messages for recipients until they come back online. Hosting an Offline Inbox is unavailable on hardware-key identities and on iOS Ratspeak Core.

Turn on **Host an Offline Inbox**, then adjust these settings as needed:

- **Stamp cost** — Proof-of-work cost required for messages stored by your inbox (`13` to `26`, default `22.5`, step `0.1`).
- **Stamp tolerance** — Allowed margin below **Stamp cost** (`0` to `6`, default `3`). Shown when **Developer mode** is on or the value is non-default.
- **Storage** — Maximum storage allocated for queued messages: `100 MB`, `500 MB` (default), `1 GB`, or `5 GB`.
- **Peer with other inboxes** — Automatically peer with other Offline Inboxes (up to `20`, default on).
- **Chosen peers** / **Sync only with these** — Specify particular Offline Inboxes to peer with, and optionally limit syncing to that list.

See [How stamps work](../concepts/stamps-ingress-and-blackholes.md#how-stamps-work) for stamp details and [Offline Inbox with lxmd-rs](../deployment/offline-inbox-lxmd.md) for standalone server hosting.

:::note[Where client Offline Inbox settings live]
Hosting an Offline Inbox lives in **Ratspeak Core**. Choosing which Offline Inbox receives **your** messages and configuring **inbound message stamps** (**Settings → Offline Inbox → Stamp protection → Require stamps**, default off) live in **Ratspeak**, not in Ratspeak Core. See [Offline Inbox](../using-ratspeak/offline-inbox.md).
:::

## Phone access

**Phone access** is available on desktop only. Use it to pair your iPhone or iPad with your desktop Ratspeak Core.

1. Choose **Add a phone**. Ratspeak Core displays a 5-minute QR code and a 6-digit code.
2. On your iPhone or iPad, open Ratspeak Core → **Network → Your devices → Add a device** and scan the QR code (or complete pairing with the code).
3. Use the **Can change settings** toggle to control whether the paired phone can change settings on your desktop Ratspeak Core.

See [Network](./network.md) and [iPhone and iPad](./iphone-and-ipad.md) for the phone side of pairing.

## Next steps

- Run an always-on host without a window in [Headless servers](./headless.md).
- Plan internet-facing servers in [VPS and backbone](../deployment/vps-and-backbone.md).
- Configure client Offline Inbox delivery in [Offline Inbox](../using-ratspeak/offline-inbox.md).
