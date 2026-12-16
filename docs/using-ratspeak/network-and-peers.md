---
sidebar_label: Network & peers
description: Inspect peers, manage Connectivity cards, read Activity logs, configure Relay mode, discover servers, and create private networks.
---

# Network and peers

Use **Peers** to inspect discovered people and routes. Use **Network** to manage your connections, view live traffic, and inspect **Activity**. For messages held while someone is offline, see [Offline Inbox](offline-inbox.md).

## The Peers view

Peers are grouped into **Contacts**, **Active** (named, heard within 2 hours), **Active, unnamed**, **Seen recently**, and **Older / unknown** (shows 300 most recent; search reaches all). Tap any group header to expand/collapse, search by name/address/status, and sort by **Name**, **Last heard**, or **Hops**.

- Peers unheard for 24 hours are pruned automatically (saved contacts and people you've messaged or played games with always stay). **Settings → Privacy and blocking → Hide known spam peers** hides unsaved bridge-style IDs.
- Selecting a peer shows **Reachability** (**Direct** or **Relayed** with hop count, first relay, last connection, and radio signal), **History**, and **Identity** (LXMF address + identity hash).
- **Block** hides the peer in Ratspeak and can optionally block their network identity across all accounts on this device. Manage blocks under **Settings → Privacy and blocking → Blocked people**.

## The Network view

**Network** shows a connection map with traffic totals, **Active peers**, **Routes**, and **Last announce**, alongside the **Connectivity** cards:

- **Internet** — public Ratspeak servers (**Ruby**, **Emerald**, **Diamond**), community **Unofficial** servers, or **Add your own server**.
- **Local Network** — zero-config LAN discovery over IPv6 multicast (`AutoInterface`).
- **Bluetooth Peer** — direct nearby phone/desktop connections (defaults to a **30-minute** session; **Stay on for** offers 10 min, 30 min, 1 hour, or Always). See [Bluetooth interfaces](../networking/bluetooth-interfaces.md).
- **Radio** — LoRa RNode over **Bluetooth**, **USB**, or **Wi-Fi**. See [LoRa and RNode](../networking/lora-and-rnode.md).
- **Host** — desktop TCP/Backbone listener (**Host a server**).
- **Find more → Discover servers** — announced servers and radios shared on the network.

Select any connection row for **Pause**, **Resume**, **Edit**, **Disconnect**, and **Open in Activity**. Use **Pause all** / **Resume all** to pause every interface at once.

### Radio battery indicator

Connected radios that report battery state display their percentage and icon next to their name:

| Charge level | Icon color | Bars |
|---|---|---|
| `> 70%` | Green | 2 bars |
| `50% – 69%` | Green | 1 bar |
| `21% – 49%` | Orange | 1 bar |
| `≤ 20%` | Red | 0 bars |

A lightning bolt appears while the radio is charging.

## Activity

The **Activity** tab records local events for network, messages, channels, calls, and automatic spam filter drops (device-only, on by default). Filter by category, search, toggle **High** detail for 10 minutes, or **Pause** / **Turn off Activity**.

- Delivered and received message events name the connection used.
- When automatic spam filtering drops peers, Activity displays a **Review** notice with **Clear network drops** (your manual blocks stay intact).
- Enable **Settings → Privacy and blocking → Protect Activity identities** to mask names/addresses until revealed.

## Relay for other devices \{#transport-mode}
**Settings → Network → Relay for other devices** controls Reticulum transport forwarding:

- **Off (default):** Normal client — sends, receives, and learns routes without relaying traffic for other nodes.
- **On:** Relays traffic whenever Ratspeak owns the local runtime.
- **Automatic:** Relays only on desktop/Wi-Fi/Ethernet with at least one non-LoRa interface, no enabled LoRa/RNode interface, and at most one recognized public server (stays off on mobile cellular/unknown links).

While relaying is active, Ratspeak connects to at most one public server (including public Backbone servers).

## Discovered servers and radios \{#discovered-servers-and-radios}
Turn on **Discover servers** under **Find more** in **Network** (briefly restarts the network) to browse published servers and radios (**All**, **Servers**, **Radios** filters; entries unheard for 3+ days move under **Show … not heard lately**).

From a discovered entry you can **Join** a server (its operator sees your IP), **Use these radio settings**, or **Trust this publisher**. Configure automatic joining (**Off**, **1**, **3**, or **5 servers**), unknown-implementation filtering, and **Trusted publishers** under **Settings → Network → Discovery**.

## Private networks \{#private-networks}
A private network lets a group publish and discover each other's hosts privately and auto-fill their IFAC network name and passphrase.

1. Open **Settings → Network → Private network** and choose **Create** or **Import** (file or QR).
2. Share the group QR/file only with trusted members — anyone with it can discover your private hosts and read their passphrases.
3. On a host (**Host a server** or host details), enable **Show in discovery**, **Share access in discovery**, and **Private network** together.

:::warning[Avoid exposing passphrases publicly]
If you enable **Share access in discovery** while **Private network** is **Off**, anyone who discovers the host can read its IFAC passphrase.
:::

## Announcing yourself

An **announce** advertises your destination so peers learn a route to you. Configure **Settings → Network → Auto-announce** (**Never**, **15 min**, **30 min**, **1 hour**, or **Custom 1–48 h**).

A fresh install defaults to **1 hour** (30 minutes in Ratspeak 1.1.0 and earlier). Shorter intervals speed up discovery after switching networks but spend more LoRa airtime and battery. Manual announces are always available via **Announce** in Network / desktop Home or a long-press on the phone tab bar.

:::note[External local Reticulum daemons]
If you want Ratspeak to attach to a separate `rnsd-rs` or Python `rnsd` running on the same machine via **Settings → Developer**, see [Shared instances and topologies](../networking/shared-instances-and-topologies.md).
:::

## Next steps

- Set up store-and-forward delivery in [Offline Inbox](offline-inbox.md).
- Manage preferences in [Settings](settings-and-identity.md) or backups in [Identity, security, and backups](identity-and-backups.md).
