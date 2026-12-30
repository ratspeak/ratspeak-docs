---
title: What is Reticulum? Cryptographic Mesh Networking Explained
sidebar_label: What is Reticulum?
sidebar_position: 2
description: Plain-language introduction to Reticulum destinations, announces, links, and how Ratspeak Core and Ratspeak use the stack.
---

# What is Reticulum?

[Reticulum](https://reticulum.network/) is the networking layer underneath Ratspeak. It is not a chat app, a radio firmware, a server, or one specific public network. It is a cryptography-based stack for building local and wide-area networks over whatever carriers are available: LoRa, serial links, packet radio, Wi-Fi, Ethernet, TCP, UDP, I2P, Bluetooth, or custom interfaces.

The important idea is simple: Reticulum gives applications a way to reach cryptographic destinations without depending on IP addresses, DNS, accounts, phone numbers, or a central service provider.

## The mental model

In IP networking, you usually send data to an address and port. In Reticulum, applications create **destinations**. A destination is a cryptographic endpoint with a short 16-byte hash. That hash is what the network routes toward.

When a destination wants to be reachable, it sends an **announce**. Transport nodes that hear the announce learn the next hop back toward that destination and may re-broadcast the announce onward. No node needs a complete map of the network. Each forwarding node only needs to know the next step that gets a packet closer.

When two endpoints need a private session, Reticulum establishes a **link**: an encrypted, ephemeral channel that can span one hop or many. Larger transfers ride over links as **resources**. Messaging applications usually add **LXMF** on top, which defines message structure, signatures, direct delivery, opportunistic single-packet delivery, and store-and-forward propagation.

For a Ratspeak user, that means a laptop, phone, standalone handheld, or server can participate in the same mesh when compatible interfaces and forwarding nodes provide a path.

## What makes it different

**Destinations replace IP addresses.** A Reticulum address is not a place in a subnet. It is a destination hash derived from an identity and an application destination name, such as `lxmf.delivery`.

**The network is medium-agnostic.** Reticulum packets can cross slow LoRa, local Wi-Fi, TCP over the public internet, I2P, serial lines, and other carriers in the same deployment. Interfaces are adapters; the packet and routing model stay the same.

**Routing is learned from announces.** There is no DNS zone, DHCP server, certificate authority, central directory, or required account provider. Reachability emerges from announces and transport nodes.

**Private LXMF conversations protect content from transport nodes.** Messages travel encrypted to the recipient, directly or through an Offline Inbox. Ratspeak Channels are different: each participant connects to a hub that can read and forward room messages. Reticulum also supports unencrypted Plain destinations for local public traffic. See [Cryptography & Protection](cryptography-and-protection.md) for these boundaries.

**It is designed for scarce links.** Reticulum assumes bandwidth can be tiny, latency can be high, and links can be intermittent. The default packet MTU is 500 bytes. Small packets help on narrow links, but application usability still depends on airtime, loss, and the amount of data you send.

## What Reticulum is not

Reticulum is not a magic replacement for physical connectivity. If no radio, cable, LAN, internet tunnel, or propagation path connects two regions, packets cannot cross the gap.

It is not the same thing as anonymity software. Reticulum omits source addresses from packets and supports initiator anonymity, but traffic timing, physical-layer observation, interface logs, and operational mistakes can still leak information.

It is not automatically store-and-forward by itself. Reticulum provides the network substrate. Offline message storage comes from an Offline Inbox (also called a propagation node).

It is not limited to off-grid radio. LoRa and RNodes are important because they make independent infrastructure practical, but Reticulum is just as comfortable over local Ethernet, Wi-Fi, TCP, UDP, I2P, or mixed networks.

## How Ratspeak uses it

[Ratspeak Core](../ratspeak-core/overview.md) creates and manages your Reticulum identity, exposes an LXMF delivery destination, and uses Reticulum interfaces to move traffic across the paths you enable. **Ratspeak** connects to Ratspeak Core on the same device to send and read messages. A computer on TCP, a phone on BLE, and a handheld on LoRa are not separate systems; they are different ways into the same Reticulum routing fabric.

When you connect an RNode or manage interfaces in Ratspeak Core, or add a contact, send a message, request a path, or use Offline Inbox in Ratspeak, you are using Reticulum concepts directly through their interfaces.

## Where to go next

Read [Key Concepts & Glossary](../concepts/key-concepts-and-glossary.md) when you need names for the moving parts. Read [Protocol Architecture](../concepts/protocol-architecture.md) when you want the routing and packet model. Read [Links & LXMF](../concepts/links-and-lxmf.md) for messaging behavior. Read [Cryptography & Protection](../concepts/cryptography-and-protection.md) for the security model and its limits.
