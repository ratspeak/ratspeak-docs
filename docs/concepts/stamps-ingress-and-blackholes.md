---
sidebar_label: Stamps, ingress & blackholes
description: How stamps work, and how Reticulum 1.6.2 and LXMF 1.3.2 resist floods and spam with proof-of-work stamps, ingress control, packet filters, and opt-in blackhole lists.
---

# Stamps, ingress control, and blackholes

Open Reticulum meshes have no central account authority or global gatekeeper. Instead, Reticulum (`1.6.2` / `rsReticulum 1.6.0`) and LXMF (`1.3.2` / `rsLXMF 1.6.0`) layer independent, local defenses so every operator can resist traffic floods and spam without sacrificing decentralization.

## How stamps work \{#how-stamps-work}

A **stamp** is a small proof of work. To make one, a device hashes the thing it stamps together with a guess, over and over, until a result meets the required **cost**. Checking a stamp takes a single hash. The sender does the work and everyone else checks it cheaply, so spam and floods become expensive while ordinary use stays light.

**Every step up in cost doubles the work.** A cost of 20 takes about 32 times the work of a cost of 15. Costs can be fractional, such as 22.5.

| What is stamped | Cost | When it is made |
|---|---|---|
| Announces | Each address announces with a stamp worth 25; nodes ask for at least 23.5 | Once per address, then saved and reused |
| Path requests | 15.8 | Each time a device asks for a route |
| Link requests | The cost the destination announces, or 12.5; messaging links ask 3.25 | Each time a link opens |
| Messages to an [Offline Inbox](../using-ratspeak/offline-inbox.md) | Set by each inbox; 22.5 by default | For each message handed to the inbox |
| Peering between Offline Inboxes | 23.2 by default; an inbox spends up to 31.5 to peer with another | Once per peer |
| Messages to a person | Only if the recipient asks; LXMF asks none by default | For each message, unless the sender holds a ticket |

On a phone or computer, stamps are background work you rarely notice. Most take a fraction of a second, and the announce stamp is made once, in seconds, when the address is created.

A microcontroller has a few megabytes of memory and a far slower processor, so the same stamps are real work. Ratspeak's [handhelds](../hardware/handheld-guide.md#offline-inbox) make them on the ESP32-S3's built-in SHA-256 engine. A path-request stamp takes under a second on average, and a stamp for an Offline Inbox at 22.5 about a minute. The [web flasher](../hardware/flashing-firmware.md#web-flasher) makes a handheld's announce stamp in your browser when you install it.

Stamps are not mining. No coins are made, nothing is written to a ledger, and a stamp only fits the announce, request, or message it was made for. Stamps are not a currency and can't be traded.

## Defense-in-depth pipeline

```mermaid
flowchart TB
    classDef rsMuted stroke-width:1.25px
    classDef rsWarn stroke-width:1.5px
    classDef rsAccent stroke-width:1.5px
    classDef rsSuccess stroke-width:1.5px

    Pkt["<b>Inbound Traffic</b><br/>TCP · LoRa · LAN"]:::rsMuted
    L1["<b>1. OS &amp; Listener</b><br/>nftables / ufw · client_limit · fast_flapping · blocked_ips"]
    L2["<b>2. Interface Gate</b><br/>IFAC · hop_limiter · ingress_control · announce_rate"]
    L3["<b>3. Network Stamps &amp; Blackholes</b><br/>Reticulum 1.6.x PoW stamps · Local &amp; subscribed blackholes"]:::rsWarn
    L4["<b>4. LXMF Admission</b><br/>Message &amp; propagation stamps · Tickets · Peer throttling"]:::rsAccent
    Ok["<b>Accepted Traffic</b><br/>Routed or delivered cleanly"]:::rsSuccess

    Pkt --> L1 --> L2 --> L3 --> L4 --> Ok
```

## 1. Proof-of-work stamps (Network & LXMF)

A **stamp** is a lightweight Hashcash-style proof-of-work value attached to an announce, path request, link request, or LXMF message. Generating a stamp requires bounded CPU time on the sender; verifying it is a single cheap hash check on every router or recipient.

### Reticulum 1.6.2 network stamps (`[stamps]`)

Network stamps protect transport routers against mass announce floods, path-request storms, and link-request floods. Both costs and values use **fractional floating-point numbers** (`f64` in rsReticulum):

| Stamp type | Default inbound cost (`*_cost`) | Default outbound target (`*_value`) | Purpose |
|---|---:|---:|---|
| **Destination announces** | `23.5` | `25.0` | Bounds mass destination announce generation |
| **Path requests (PR)** | `15.8` | `15.8` | Raises cost of path-request amplification storms |
| **Link requests (LR)** | `12.5` | *(per destination)* | Protects link responders from handshake floods (`lr_cost`, max `40`) |

Reticulum `1.6.2` (`rsReticulum 1.6.0`) stamps announces and path requests, always stamps link requests, and enforces all three by default: traffic without a stamp that meets its cost is dropped. Announces wait until their stamp is ready. As in Python, the `[stamps]` switches only turn these behaviors on; see [`[stamps]`](../reference/configuration-reference.md#stamps).

### LXMF 1.3.2 message & propagation stamps + tickets

- **Direct message stamps:** A recipient can advertise a cost in its `lxmf.delivery` announce; LXMF asks none by default. `lxmd-rs` asks `12` for its own delivery address (`[lxmf] stamp_cost`).
- **Propagation stamps (`propagation_stamp_cost_target = 22.5`, `propagation_stamp_cost_flexibility = 3.0`, `peering_cost = 23.2`, `remote_peering_cost_max = 31.5`):** Propagation nodes reject deposits stamped below the target minus the flexibility, and throttle misbehaving sync peers for `propagation_stamp_throttle` minutes (minimum `5`). Stamps are made over the message itself, as LXMF 1.3.2 makes them; the older expanded form is still accepted.
- **Tickets (fast path for known correspondents):** Once two people correspond, a recipient can issue a time-bounded **ticket** that lets the peer bypass LXMF proof-of-work on future messages. Tickets keep first contact expensive for spammers while everyday chats remain instant and battery-friendly (tickets expire and never bypass a local block).

### Configuring and viewing stamps in the apps

- **Hosting an Offline Inbox:** Set the stamp cost (`13`–`26`, default `22.5`, step `0.1`) in **Ratspeak Core → Hosting → Offline Inbox** (see [Hosting](../ratspeak-core/hosting.md)). With Developer mode enabled, **Stamp tolerance** (`0`–`6`, default `3`) sets how far below the target cost the inbox still accepts.
- **Inbound message stamps:** Turn on **Require stamps** in **Ratspeak → Settings → Offline Inbox → Stamp protection** (off by default; cost `8`, `12`, or `16`).
- **Activity and sending status:** Stamp work appears in **Ratspeak Core → Activity** under `Stamp` (`lxmf.stamp` and `rns.stamp`; see [Activity](../ratspeak-core/activity.md)). While generating a stamp, Ratspeak displays `Sending, preparing a stamp` or `Sending, preparing a stamp for the Offline Inbox`.

## 2. Ingress control (`ingress_control`) & rate limits

Ingress control is **enabled by default** (`ingress_control = yes`) on every Reticulum interface to absorb sudden announce or path-request bursts — whether from a reconnecting subnet, a misconfigured device, or a deliberate flood:

- **New vs. established windows:** During the first `ic_new_time` seconds (`7200` s = 2 hours) after an interface comes up, tighter burst triggers apply (`ic_burst_freq_new = 3.0/s` for announces, `ic_pr_burst_freq_new = 3.0/s` for path requests). After that warmup window, established limits apply (`ic_burst_freq = 10.0/s`, `ic_pr_burst_freq = 8.0/s`).
- **Bounded holding queue:** When incoming traffic exceeds the burst rate, excess announces are held for `ic_burst_hold` (`15` s) + `ic_burst_penalty` (`15` s) in a bounded queue (`ic_max_held_announces = 64`), then released gradually every `ic_held_release_interval` (`5` s). Already-known active destinations take priority over floods of brand-new unknown hashes.
- **Per-destination rate limiting:** `announce_rate_target` (for example `3600` s for hourly), `announce_rate_grace`, and `announce_rate_penalty` throttle individual noisy destinations without penalizing quiet neighbors sharing the same link. (Ratspeak defaults auto-announce to **1 hour** under **Settings → Privacy and blocking → Announces → Auto-announce** so healthy clients stay under public hubs' hourly targets.)
- **Packet filters (`[filter]`):** `hop_limiter` drops packets arriving at or above a hop ceiling (`[filter] hop_limiter` globally, or per-interface `hop_limiter` in `rsReticulum 1.5.1+`), while `ignored_types` / `required_only` + `allowed_types` filter unwanted destination aspects before they consume routing table space.

## 3. Blackhole management

When specific cryptographic identities abuse your node, operators can **blackhole** their 32-character identity hash locally (`rnpath-rs -B <identity_hash> --duration <hours> --reason "..."` and remove with `rnpath-rs -U <hash>`):

- **Local enforcement:** Your node immediately drops announces and routed traffic from that identity.
- **Opt-in shared lists:** A transport operator can publish their blocklist (`publish_blackhole = yes` under `[reticulum]`), and peer hubs can explicitly subscribe to trusted operators (`blackhole_sources = <hash1>, <hash2>`, refreshed every `blackhole_update_interval` **minutes**, default `60`, minimum `2`).
- **No global kill switch:** Subscription is strictly local and opt-in — no single operator can unilaterally ban an identity across the Reticulum network.

## Next steps

- Apply these defenses step-by-step on a live server in [Hardening, Firewalls, and Anti-flood](../deployment/hardening-firewalls-and-anti-flood.md).
- Inspect every daemon key in [`rnsd-rs` config](../reference/configuration-reference.md) and [`lxmd-rs` config](../reference/lxmd-configuration.md).
