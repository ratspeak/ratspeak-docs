---
title: Reticulum Links & LXMF Messaging Protocol Explained
sidebar_label: Links and LXMF
sidebar_position: 6
description: How Reticulum links, channels, buffers, resources, and LXMF delivery modes, Offline Inboxes, stamps, and tickets work.
---

# Links and LXMF

Reticulum and LXMF solve different layers of the same problem. Reticulum finds destinations and moves encrypted packets across the mesh. LXMF defines the message format and delivery behavior that Ratspeak, Sideband, NomadNet, and other messengers use on top of Reticulum.

The important split:

- **Reticulum Link** - an encrypted session between two destinations.
- **Reticulum Resource** - a reliable larger transfer over a link.
- **LXMF Message** - the signed message envelope that may be delivered directly, opportunistically, or through propagation.

## What a Reticulum Link Is

A link is an encrypted, ephemeral, point-to-point session between two Reticulum destinations. It can be direct or multi-hop. The link is not the physical radio or TCP connection; it is an abstract encrypted channel across whatever path Reticulum has found.

Links provide forward secrecy through ephemeral X25519 key exchange. Once a link ends, its session keys are not reused. A later compromise of a long-term identity should not decrypt old link traffic.

Links are used for stateful work: request/response APIs, reliable channels, large transfers, and LXMF Direct delivery when both parties are reachable.

## Link Establishment

```mermaid
sequenceDiagram
    participant Alice as Alice (Initiator)
    participant Relay as Transport Relay
    participant Bob as Bob (Destination)

    Alice->>Relay: 1. Link Request (ephemeral key)
    Relay->>Bob: Forward & mark Link ID
    Bob->>Relay: 2. Signed Link Proof
    Relay->>Alice: Return proof on marked path
    Note over Alice,Bob: 3. Active forward-secret Link
    Alice-->>Bob: 4. Optional Identify (encrypted)
```

At a high level, link establishment works like this:

1. **Link request.** The initiator creates fresh ephemeral key material and sends a Link Request packet to the destination hash. Since Reticulum 1.6.2, the key itself is the request's [stamp](stamps-ingress-and-blackholes.md#how-stamps-work): the initiator searches for a key that meets the destination's announced link cost, or 12.5 when it announced none.
2. **Path marking.** Transport nodes that forward the request remember the link ID, which is derived from the request packet.
3. **Proof.** The destination accepts the request, creates its own ephemeral key material, signs proof material with its destination identity, and sends a proof packet back to the link ID.
4. **Active link.** Once the proof is verified, both ends can derive the same symmetric key and exchange encrypted packets addressed to the link ID.

The initiator does not have to reveal a long-term identity just to open a link. If an application wants the remote side to know who opened the session, it can identify over the encrypted link afterward with a signed identity packet. That identification step is optional and application-driven.

The first Link Request still uses normal Reticulum path discovery and may be broadcast when no path is known. After the responder accepts that request and the initiator validates its proof, the Link stays bound to the exact interface that completed the handshake. Link data, resources, keepalives, proofs, and teardown do not fall back to another interface if that interface disappears or becomes unusable; the Link closes and a new Link must discover a new path. This prevents an established session from unexpectedly leaking onto an unrelated radio or network interface.

The signing key for a packet receipt proof depends on the proof sender's role. When the Link initiator acknowledges a received packet, it signs with the temporary key advertised in the Link Request. When the responder acknowledges one, it signs with the destination identity that accepted the Link. This lets either peer authenticate delivery without requiring an initiator to disclose its long-term identity.

## Link Timers

The defaults below match `rsReticulum` 1.6.0 (used by Ratspeak Core 1.0.0):

| Timer | Default behavior |
|-------|------------------|
| Establishment timeout | Based on roughly 6 seconds per expected hop |
| Keepalive | Adaptive, between 5 and 360 seconds, based on observed RTT |
| Stale handling | A quiet link is marked stale after about two keepalive intervals, then closed if no response arrives |

On a healthy LAN these values are rarely noticeable. On LoRa, packet radio, and long multi-hop paths, the extra patience keeps links from failing just because the medium is slow.

## What Rides on a Link

Multiple higher-level primitives can share a single established Link simultaneously without reopening handshakes:

### Reticulum Channels

Reliable, ordered, sequenced message delivery over an active Link (separate from Ratspeak's hub-hosted **Channels** chat rooms). Reticulum Channels handle window sizing, acknowledgements, and retransmissions automatically for structured application messages that fit within a Channel envelope.

### Buffers (streaming byte pipes)

**Buffers** layer a continuous, stream-oriented byte pipe (`create_bidirectional_buffer` / `RawChannelReader` & `RawChannelWriter`) on top of a Reticulum Channel with a 16-bit `stream_id`. Applications read and write arbitrary byte streams (`AsyncRead` / `AsyncWrite` in Rust) without manual packet framing or chunking — ideal for interactive shells (`rnsh-rs`), serial tunnels, or continuous telemetry streams.

### Request / Response (RPC over Links)

**Request / Response** provides RPC-style calls over an established Link:

- A server registers a handler on a destination path (for example `"/echo"` or `"/status"`) with an access policy (`AllowAll`, `AllowList` of authorized identity hashes, or `AllowNone`).
- A client invokes `link.request(path, payload, timeout)` over the encrypted Link.
- Small requests and responses travel in single encrypted Link packets; payloads exceeding a single packet are **automatically promoted to a Reticulum Resource** with progress tracking and integrity verification.

Request / Response powers NomadNet page fetching, remote node administration (`rnstatus-rs -R`, `rnpath-rs -R`, `lxmd-rs --remote`), and `rngit-rs` Git operations.

### Resources

**Resources** provide reliable, chunked, integrity-verified transfers for payloads larger than one packet (files, images, voice memos, and large LXMF messages). Resources support optional compression (negotiated with the peer), automatic part retransmission, streaming directly to disk on the receiver (`receive_resource_files` / `accept_to_file`), and multi-segment transfers on full host nodes. (On `no_std` MCU targets using `rsReticulumLite`, local Resource transfers are capped at **3,659 bytes**, encrypted and single-segment.)

## What LXMF Adds

LXMF is the message layer used by Ratspeak. It defines a compact signed envelope containing:

- Source and destination information.
- Timestamp.
- Optional title and content body.
- Structured fields for application-specific data.
- Sender signature for origin verification.
- Delivery metadata such as stamps, tickets, and propagation state.

LXMF is deliberately small enough for constrained links but flexible enough for chat, mail-like workflows, telemetry, game moves, and app-specific payloads.

## Delivery Modes

```mermaid
flowchart TD
    classDef rsAccent stroke-width:1.5px
    classDef rsSuccess stroke-width:1.5px
    classDef rsWarn stroke-width:1.5px
    classDef rsDanger stroke-width:1.5px

    S["<b>Send Message (Automatic)</b>"]:::rsAccent --> Pick{"Short text, ratchet known,<br/>no open Link, fits 1 packet?"}
    Pick -- "Yes" --> Opp["<b>Opportunistic</b><br/>1 encrypted packet"]
    Pick -- "No" --> Dir["<b>Direct</b><br/>Link or Resource"]
    Opp --> Proof{"Proof<br/>received?"}
    Dir --> Proof
    Proof -- "Yes" --> Del["<b>Delivered</b><br/>Proof verified"]:::rsSuccess
    Proof -- "No" --> Inbox{"Offline Inbox<br/>configured?"}
    Inbox -- "Yes" --> PropTry["<b>Try Offline Inbox</b><br/>Deposit sealed blob"]
    PropTry -- "Accepted" --> Prop["<b>In Offline Inbox</b><br/>Held for pickup"]:::rsAccent
    PropTry -- "Failed" --> Retry{"Network error &amp;<br/>Keep trying ON?"}
    Inbox -- "No" --> Retry
    Retry -- "Yes (&lt; 24 h)" --> Wait["<b>Waiting to send</b><br/>Retries on wake / 5 m"]:::rsWarn
    Wait -. "Retry" .-> Pick
    Retry -- "No / expired" --> Fail["<b>Not delivered</b><br/>Failed or timed out"]:::rsDanger
```

LXMF can deliver a message three ways.

| Mode | How it works | Best for |
|------|--------------|----------|
| **Direct** | Open a Reticulum link to the recipient and send over that encrypted session | Normal conversations, reliable delivery, larger messages |
| **Opportunistic** | Send a small encrypted message as one Reticulum packet with no link setup and await its packet proof | Tiny notes, alerts, and low-overhead traffic |
| **Propagated / Offline Inbox** | Store the encrypted message in an Offline Inbox until the recipient asks for it | Offline recipients and delay-tolerant messaging |

The default opportunistic content ceiling is 287 bytes, but title, fields, serialization, and stamps reduce the usable text budget. The complete message must fit one encrypted packet. Oversized opportunistic messages use Direct delivery; Direct messages that do not fit a link packet use a resource.

In Ratspeak, **Automatic** uses Opportunistic for ordinary text only when Ratspeak Core knows a recipient ratchet and has no reusable active or pending link. Otherwise it uses Direct. Attachments and game traffic use Direct. When Offline Inbox is configured, an eligible failed live delivery can fall back to it. **Propagated** means an inbox accepted the message, not that the recipient has read or received it. Ratspeak exposes its current transfer limits from the host; do not use the packet ceiling as a chat length limit.

## Offline Inboxes \{#propagation-nodes}

An Offline Inbox (also called a propagation node) is a Reticulum node running `lxmd-rs` or Ratspeak Core's hosted Offline Inbox that stores encrypted messages for recipients who are offline or not currently reachable. When the recipient comes online, their client asks the inbox for waiting mail. You will see the technical LXMF term in Reticulum tools, `lxmd-rs`, and protocol documentation.

Offline Inboxes do not need plaintext access to the messages they store. They are useful because they provide availability, not because they are trusted with content.

They are also how messaging can stay reliable on a mesh that is not always fully connected. Your recipient does not have to be online at the exact moment you press send: the sender deposits the message in a suitable inbox, and the recipient later syncs from an inbox that holds it. Each inbox asks senders for a stamp at a cost it sets. Storage limits, expiry, and inbox availability still affect pickup.

## Stamps and Tickets

LXMF uses [**stamps**](stamps-ingress-and-blackholes.md#how-stamps-work) as proof-of-work against unsolicited traffic. A recipient can publish a stamp cost, and unknown senders must attach enough work for the message to be accepted. Offline Inboxes ask a stamp for every message deposited with them.

**Tickets** are the fast path for known correspondents. A recipient can issue a ticket to a sender, letting future messages bypass proof-of-work until the ticket expires.

The result is a practical split: first contact can cost a small amount of CPU, while established conversations stay lightweight.
