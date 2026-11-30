---
sidebar_label: Stamps, ingress & blackholes
description: How Reticulum 1.6.x and LXMF 1.3.x resist floods and spam with proof-of-work stamps, ingress control, and blackhole lists.
---

# Stamps, ingress control, and blackholes

Open mesh networks have no central registration gatekeeper. Instead, Reticulum and LXMF combine three complementary defense layers to raise the cost of spam and floods without breaking decentralization.

## 1. Proof-of-work stamps (Network & LXMF)

A **stamp** is a small Hashcash-style proof-of-work value attached to an announce, path request, link request, or LXMF message. Generating a stamp requires modest CPU work from the sender; verifying it takes a single cheap hash check on the receiver.

- **Network stamps (Reticulum 1.6.x, `[stamps]`):** Protect transport routers against mass announce floods, path-request storms, and link-request floods (`destination_cost`, `pr_cost`, `lr_cost`). Costs can be fractional (e.g. `15.8`, `23.5`).
- **LXMF stamps & tickets (LXMF 1.3.x):** Protect messaging recipients and propagation nodes against unsolicited message spam (`stamp_cost`, `propagation_stamp_cost_target`, `peering_cost`).
- **Tickets (fast path for known peers):** Once two people correspond, a recipient can issue a time-bounded **ticket** allowing the peer to bypass LXMF proof-of-work on subsequent messages — keeping first contact expensive for spammers while everyday chats stay instant and battery-friendly.

## 2. Ingress control (`ingress_control`)

Ingress control protects every interface against sudden announce or path-request bursts — whether from a misbehaving peer, a reconnecting branch, or a deliberate flood.

- **New vs. established windows:** A newly started interface uses tighter burst thresholds (`ic_burst_freq_new = 3.0/s`, `ic_pr_burst_freq_new = 3.0/s`) during its initial `ic_new_time` (default 2 hours), then relaxes to established thresholds (`ic_burst_freq = 10.0/s`, `ic_pr_burst_freq = 8.0/s`).
- **Bounded holding queue:** Once incoming announces exceed the burst rate, excess announces are held in a bounded queue (`ic_max_held_announces = 64`) for `ic_burst_hold` + `ic_burst_penalty` seconds, then released steadily every `ic_held_release_interval` (5 s). Already-known active destinations still get priority over floods of brand-new unknown hashes.
- **Per-destination rate limiting:** `announce_rate_target`, `announce_rate_grace`, and `announce_rate_penalty` throttle individual noisy destinations without penalizing quiet neighbors on the same link.

## 3. Blackhole management

When a specific cryptographic identity behaves abusively, transport operators can **blackhole** its 32-character identity hash (`rnpath-rs -B <hash> --duration <hours> --reason "..."`).

- **Local enforcement:** The node drops announces and traffic from that identity immediately.
- **Opt-in shared lists:** A transport operator can publish their blocklist (`publish_blackhole = yes`), and peer hubs can choose to subscribe (`blackhole_sources = <trusted_transport_hash>`). Subscription is strictly opt-in and local — no single operator can ban an identity globally across the whole network.

## Next steps

- Apply these defenses on a live server in [Hardening, Firewalls, and Anti-flood](../deployment/hardening-firewalls-and-anti-flood.md).
- Inspect all config keys in [`rnsd-rs` config](../reference/configuration-reference.md) and [`lxmd-rs` config](../reference/lxmd-configuration.md).
