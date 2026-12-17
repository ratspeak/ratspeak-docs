---
sidebar_label: Network & peers
description: Browse Peers, use You and the network quick controls, set Auto-announce, and find where interfaces, Activity, and Relay live in Ratspeak Core.
---

# Network and peers

Use **Peers** in Ratspeak to inspect discovered people and routes, and use **You and the network** (desktop) or **Settings → Network** for connection status and quick controls. Adding interfaces, reading **Activity**, and configuring Relay, Discovery, and private networks all live in **Ratspeak Core**.

For messages held while someone is offline, see [Offline Inbox](offline-inbox.md).

## The Peers view

Peers are grouped into **Contacts**, **Active** (named, heard within 2 hours), **Active, unnamed**, **Seen recently**, and **Older / unknown** (shows the 300 most recent; search reaches all). Tap any group header to expand or collapse it, search by name, address, or status, and sort by **Name**, **Last heard**, or **Hops**.

- Peers unheard for 24 hours are pruned automatically. Saved contacts and people you have messaged or played games with always stay. **Settings → Privacy and blocking → Hide known spam peers** hides unsaved bridge-style IDs.
- Selecting a peer shows **Reachability** (**Direct** or **Relayed** with hop count, first relay, last connection, and radio signal), **History**, and **Identity** (LXMF address and identity hash).
- **Block** hides the peer in Ratspeak and can optionally block their network identity across all accounts on this device. Manage blocks under **Settings → Privacy and blocking → Blocked people**.

## You and the network

Check connection status and use quick controls without leaving Ratspeak:

- **Desktop:** Open **You and the network** in the bottom of the left sidebar, or go to **Settings → Network**.
- **Mobile:** Open **Menu → Ratspeak Core** for quick controls and a shortcut to **Ratspeak Core**, or go to **Settings → Network**.

To add, edit, pause, or remove interfaces — Internet servers, local network, Bluetooth Peer, and LoRa radios — open **Ratspeak Core → Network**. See [Ratspeak Core network](../ratspeak-core/network.md), [Bluetooth interfaces](../networking/bluetooth-interfaces.md), and [LoRa and RNode](../networking/lora-and-rnode.md).

To host a server, an Offline Inbox, or a Channel Hub (desktop), open **Ratspeak Core → Hosting**. See [Ratspeak Core hosting](../ratspeak-core/hosting.md).

## Announcing yourself

An **announce** advertises your destination so peers learn a route to you. Configure automatic announces in **Ratspeak → Settings → Privacy and blocking → Announces → Auto-announce**: **Never**, **15 minutes**, **30 minutes**, **1 hour** (default), or **Custom…** (1–48 hours).

Shorter intervals speed up discovery after switching networks, but they use more LoRa airtime and battery. To send a manual announce at any time, select **Announce** on **Home** (desktop), tap and hold the bottom bar (mobile), or select **Announce** at the top of **Ratspeak Core → Network**.

## Activity

The device-only event log for network traffic, messages, stamps, channels, calls, and automatic spam drops lives in **Ratspeak Core → Activity**. In Ratspeak, a message's delivery details have **Open in Ratspeak Core**, which opens that message's events there directly. See [Ratspeak Core Activity](../ratspeak-core/activity.md).

## Relay for other devices \{#transport-mode}

**Relay for other devices** controls Reticulum transport forwarding (forwarding network traffic for other nodes). Configure it in **Ratspeak Core → Settings → Network**; see [Ratspeak Core network](../ratspeak-core/network.md) and [Ratspeak Core settings](../ratspeak-core/settings.md).

## Discovered servers and radios \{#discovered-servers-and-radios}

Browse announced servers under **Ratspeak Core → Network → Find more → Discover servers**, and configure **Discovery** options under **Ratspeak Core → Settings → Network**. See [Ratspeak Core network](../ratspeak-core/network.md) and [Ratspeak Core settings](../ratspeak-core/settings.md).

## Private networks \{#private-networks}

Creating, importing, and sharing a **Private network** lives in **Ratspeak Core → Settings → Network** (and host options in **Ratspeak Core → Hosting**). See [Ratspeak Core settings](../ratspeak-core/settings.md) and [Ratspeak Core hosting](../ratspeak-core/hosting.md).

:::note[External local Reticulum daemons]
To attach **Ratspeak Core** to a separate `rnsd-rs` or Python `rnsd` running on the same machine, see [Ratspeak Core settings](../ratspeak-core/settings.md) and [Shared instances and topologies](../networking/shared-instances-and-topologies.md).
:::

## Next steps

- Set up store-and-forward delivery in [Offline Inbox](offline-inbox.md).
- Manage connections and radios in [Ratspeak Core network](../ratspeak-core/network.md).
- Manage preferences in [Settings](settings-and-identity.md) or backups in [Identity, security, and backups](../ratspeak-core/identity.md).
