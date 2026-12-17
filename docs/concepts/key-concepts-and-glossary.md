---
sidebar_position: 3
description: Definitions of core Ratspeak, Ratspeak Core, Reticulum, and LXMF terms used across the documentation.
---

# Key concepts and glossary

A reference for the terms used throughout the Ratspeak and Reticulum docs. Read [What is Reticulum?](../concepts/what-is-reticulum.md) first if you want the short conceptual overview; use this page when a word needs a precise meaning.

---

## Identity & Addressing

**Identity.** The cryptographic root of a Reticulum participant, service, device, or application endpoint. A software Reticulum identity has a 64-byte private keyset: 32 bytes for X25519 key agreement and 32 bytes for an Ed25519 signing seed. Back it up like an SSH key. Anyone with the private key can act as that identity.

**Ratspeak Identity.** A normal Reticulum identity created and stored by [Ratspeak Core](../ratspeak-core/identity.md). Ratspeak and any other local client attached to Ratspeak Core share it. There is nothing protocol-special about it; it interoperates with other Reticulum implementations.

**Destination.** An addressable endpoint created by an application. A Single destination combines an identity with an application destination name such as `lxmf.delivery`. Reticulum has four destination types: Single, Group, Plain, and Link. Ratspeak messaging primarily uses Single destinations and Links.

**Address / Destination Hash.** The 16-byte truncated SHA-256 value Reticulum routes toward. In user interfaces it is displayed as 32 hex characters, for example `0123456789abcdef0123456789abcdef`. Reticulum does not route on IP addresses, domain names, usernames, or phone numbers.

**Name Hash.** The 10-byte hash of an application destination name such as `lxmf.delivery`. For Single destinations, the final destination hash also includes the identity hash, which is why two users can both have an `lxmf.delivery` destination without sharing the same address.

**Ratchet.** A rotating X25519 key advertised in announces by destinations that enable ratchets. It provides forward secrecy for link-less Single destination packets. Default parameters retain 512 generated ratchets, rotate no more often than every 1800 seconds, and expire received ratchets after about 30 days.

---

## Apps, Nodes & Routing

**Ratspeak Core.** The network app and host that runs your Reticulum node, stores your identities and database, owns your connections and radios, and hosts optional services (Offline Inbox, Channels hub, and relaying). Install Ratspeak Core alongside Ratspeak on every computer, phone, or tablet. Its sections are **Network**, **Hosting**, **Activity**, **Identity**, and **Settings**.

**Ratspeak.** The desktop and mobile messenger for private LXMF chats, attachments, Offline Inbox delivery, hub-hosted Channels, experimental voice calls, and LRGP games. It connects to Ratspeak Core on the same device.

**`ratspeakd`.** The headless Ratspeak Core host process. One long-lived `ratspeakd` process per profile owns the database, identities, and network interfaces, serving local clients (Ratspeak Core, Ratspeak, and `ratspeakctl`) over a local socket or named pipe.

**`ratspeakctl`.** The command-line client for talking to `ratspeakd`. Run `ratspeakctl commands` to list every command in the host's contract, `ratspeakctl help <command>` to inspect its arguments and reply, `ratspeakctl events` to stream events, or `ratspeakctl stop` to stop the host. See [Headless mode](../ratspeak-core/headless.md).

**Relay.** Forwarding network traffic for other devices or nodes. A node relays when transport is enabled (such as **Relay for other devices** in Ratspeak Core or `enable_transport = Yes` in `rnsd-rs`). Relaying does not mean storing offline messages (see **Offline Inbox**) or forwarding chat rooms (see **Ratspeak Channels**).

**Reticulum Instance.** A running Reticulum stack on a device or process. It owns interfaces, keeps local path state, and sends or receives traffic for local applications.

**Transport Node.** A Reticulum instance with `enable_transport = Yes`. It forwards packets for other nodes and is what makes multi-hop reachability possible. Always-on machines, gateways, and infrastructure nodes are good transport-node candidates.

**Announce.** A signed packet that tells the mesh a destination exists and how to start reaching it. Announces carry the public key material for a destination, optional application data, and an optional ratchet key. Transport nodes use announces to populate path tables.

**Path.** A route toward a destination, stored locally as a next hop, interface, and hop count. Reticulum nodes do not need a complete map of the mesh; each transport node only needs the next step that moves a packet closer.

**Path Request.** A request for the network to find or refresh a route to a destination hash. Ratspeak exposes this as **Request Path** when a contact is known but not currently reachable.

**Network Stamp.** A proof-of-work value that Reticulum attaches to announces, path requests, and link requests, as LXMF does to messages. Since Reticulum 1.6.2, nodes require them by default; see [How stamps work](stamps-ingress-and-blackholes.md#how-stamps-work).

**Hop.** One forwarding step through a transport node. The default maximum announce depth is 128 hops, which is far beyond normal real-world deployments.

**Mesh.** The set of Reticulum nodes reachable through one or more compatible interfaces and transport nodes. A mesh can span mixed media: LoRa, LAN, TCP, I2P, BLE, serial, and other carriers.

---

## Interfaces & Carriers

**Interface.** A driver that lets Reticulum send and receive bytes over a particular medium. Examples include TCP, UDP, AutoInterface, RNode LoRa, serial, KISS, AX.25 KISS, I2P, Backbone, Bluetooth LE, and custom modules.

**AutoInterface.** Zero-configuration LAN discovery over IPv6 multicast. By default, discovery uses UDP port `29716` and data uses UDP port `42671`. It works only where the local network allows multicast and matching `group_id` values.

**RNode.** A class of LoRa transceivers that speak Reticulum-friendly framing over USB serial, Android USB-OTG, Bluetooth LE, or a TCP bridge. RNodes are how Reticulum reaches off-grid radio networks without depending on cell service or the internet.

**KISS.** A simple framing protocol from packet radio. Reticulum's KISS interfaces can use TNCs, modems, and compatible radio devices that expose KISS over serial or TCP.

**Backbone.** A high-throughput TCP-based interface intended for efficient WAN links between Reticulum nodes. It is useful for infrastructure and server roles; ordinary TCP client/server interfaces are still valid and widely used.

**IFAC.** Interface Access Codes. IFAC signs packets with material derived from the configured `network_name` and/or passphrase. Receivers without matching IFAC settings drop those packets before they enter the local Reticulum stack. IFAC segments a carrier; it does not replace end-to-end encryption.

**Bandwidth Cost / Announce Cap.** The share of an interface's bandwidth that can be spent on announces and related maintenance traffic. The default announce cap is 2%, which limits scheduled announce traffic; it is not a guarantee that a busy link cannot become congested.

---

## Encryption, Links & Transfer

**Single Destination.** The most common destination type. It is bound to an identity and can be reached over multiple hops. Packets to a Single destination are encrypted for the holder of that identity's private key, or for its current ratchet key when one is known.

**Plain Destination.** A direct-only, unencrypted destination type for local public broadcast or discovery. Plain destinations are not transported over multiple hops.

**Group Destination.** A direct-only destination encrypted with a pre-shared symmetric key. Anyone with the group key can read packets for that destination.

**Link.** An encrypted point-to-point session between two destinations. A link can cross multiple hops, uses ephemeral key exchange, and provides a better substrate for reliable channels, request/response workflows, and larger transfers.

**Reticulum Channel.** An ordered, reliable stream of application messages over a Reticulum link. This protocol facility is distinct from Ratspeak’s room-based Channels feature.

**Ratspeak Channels.** Rooms served by a hub. Participants connect through encrypted links, and the hub can read and forward room messages; private, invite, or key settings control access.

**Resource.** A reliable transfer over a link for payloads larger than a single packet. Resources handle chunking, sequencing, verification, retransmission, and reassembly.

**MTU / MDU.** Reticulum's default network MTU is 500 bytes. The plain packet MDU is 464 bytes, the encrypted Single packet payload limit is 383 bytes, and the default link packet MDU is 431 bytes. IFAC/interface capacity can reduce usable space, and LXMF adds its own envelope and signature overhead. With link MTU discovery, on by default, a Link uses the largest packets its path allows.

**Forward Secrecy.** The property that compromising a long-term identity key later does not retroactively decrypt old traffic. Reticulum gets this from ephemeral link key exchange and, for link-less Single destination packets, from destination ratchets when enabled.

**End-to-End Encryption.** Encryption applied by the originator and removed by the intended endpoint. A transport node relaying private LXMF traffic cannot read it. A Ratspeak Channels hub is an application endpoint and can read and forward room traffic.

---

## Messaging

**LXMF.** The Lightweight Extensible Message Format. It is the messaging layer used by Ratspeak, Sideband, NomadNet, and other Reticulum applications. LXMF defines message serialization, sender signatures, delivery methods, propagation, stamps, and tickets.

**Direct Delivery.** LXMF opens a Reticulum link to the recipient and delivers the message over that encrypted session. This is preferred when the recipient is reachable and the message needs reliable delivery.

**Opportunistic Delivery.** LXMF sends a small message as one encrypted Reticulum packet without establishing a link. The default LXMF opportunistic content ceiling is 287 bytes, with the usable text budget reduced by title, fields, serialization, and stamp overhead. It has no Link session, but the recipient can return an authenticated Reticulum packet proof; no returned proof leaves delivery uncertain.

**Propagated Delivery.** LXMF gives the encrypted message blob to an Offline Inbox, which stores it until the recipient connects and requests waiting mail.

**Automatic delivery.** In Ratspeak, ordinary text can use Opportunistic delivery when a recipient ratchet is known and no reusable link is active or pending; otherwise it uses Direct. Eligible failures can fall back to Offline Inbox when configured.

**Offline Inbox.** Ratspeak's name for an LXMF store-and-forward node (also called a propagation node): it holds encrypted messages until the recipient collects them. In **Automatic** mode, Ratspeak chooses a reachable inbox; in **Manual** mode, you pin a specific inbox address. Each inbox asks senders for a stamp at a cost it sets. When hosting an Offline Inbox in [Ratspeak Core](../ratspeak-core/hosting.md), the stamp cost is `13`–`26` (default `22.5`, step `0.1`), and developer-mode **Stamp tolerance** is `0`–`6` (default `3`).

**Propagation Node.** The technical LXMF term for an Offline Inbox, such as `lxmd-rs`. It is a delivery aid, not a trust anchor; message contents remain encrypted to the recipient.

**Stamp.** A small proof of work that keeps spam and floods expensive. A sender makes a stamp to meet a cost, and every step up in cost doubles the work. Announces, path requests, link requests, messages to an Offline Inbox, and messages to recipients who ask for one carry stamps. No coins are mined; see [How stamps work](stamps-ingress-and-blackholes.md#how-stamps-work).

**Ticket.** A per-sender token that lets a trusted correspondent bypass stamp work for future messages. Tickets keep ongoing conversations lightweight after first contact.

**Sideband / NomadNet.** Other Reticulum applications. Sideband is a graphical LXMF messenger. NomadNet is a terminal client and page system. Ratspeak interoperates with them through Reticulum and LXMF.

---

## Tools

The core Ratspeak Core and Reticulum tools most operators encounter are:

- **`ratspeakd`** - the headless Ratspeak Core host daemon.
- **`ratspeakctl`** - the command-line client for inspecting and controlling `ratspeakd`.
- **`rnsd-rs`** - the standalone Reticulum daemon. It owns interfaces and routing state for local clients.
- **rnstatus-rs** - shows interface status and traffic counters.
- **rnpath-rs** - inspects, requests, and manages paths.
- **rnid-rs** - creates, inspects, imports, exports, hashes, signs, verifies, encrypts, and decrypts Reticulum identities and identity-bound files.
- **rncp-rs** - copies files over Reticulum resources.
- **rnprobe-rs** - probes a destination, similar in spirit to `ping`.

Other standalone tools include `rnsh-rs` and `rnx-rs` for remote shells and commands, `rnodeconf-rs` for installing and configuring RNode firmware, and `rngit-rs` for [git over Reticulum](../developers/rngit.md). See [CLI tools reference](../reference/cli-tools-reference.md) and [rsReticulum](../developers/rsreticulum.md#for-node-operators) for the full list, and check each tool's help before using it.
