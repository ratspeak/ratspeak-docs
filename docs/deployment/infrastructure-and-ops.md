---
sidebar_label: Infrastructure overview
description: Entry point for headless ratspeakd, rnsd-rs, lxmd-rs, Docker, Raspberry Pi, firewall/anti-flood, monitoring, and channel hub runbooks.
---

# Infrastructure and operations

Choose the focused runbook that matches what you are operating:

| Runbook | Use it when you want to… |
|---|---|
| [Headless `ratspeakd`](../ratspeak-core/headless.md) | Run Ratspeak Core's `ratspeakd` host and `ratspeakctl` on a server with no window, using the same host contract as desktop Ratspeak Core. |
| [VPS & public backbone](vps-and-backbone.md) | Run an always-on `rnsd-rs` transport hub with `BackboneInterface`, `systemd`, and optional public discovery. |
| [Offline Inbox (`lxmd-rs`)](offline-inbox-lxmd.md) | Host a dedicated Offline Inbox (also called a propagation node) with `lxmd-rs` paired cleanly with `rnsd-rs`, or use the built-in Offline Inbox in Ratspeak Core. |
| [Docker & Compose](docker-and-compose.md) | Deploy `rnsd-rs`, `lxmd-rs` (shared network namespace), or an `i2pd` sidecar in containers. |
| [Raspberry Pi gateway](raspberry-pi-gateway.md) | Bridge local LoRa handhelds onto LAN/WAN with an SBC, USB RNode, and optional solar power. |
| [Hardening, Firewalls, and Anti-flood](hardening-firewalls-and-anti-flood.md) | Triage active floods and configure `BackboneInterface` limits, `blocked_ips`, `ufw`/`nftables`, ingress control, filters, stamps, and blackholes. |
| [Monitoring & upgrades](monitoring-and-upgrades.md) | Administer remote nodes over Reticulum, script JSON health checks, back up SQLite safely, and upgrade cleanly. |
| [Hosting a channel hub](hosting-a-channel-hub.md) | Run and moderate a shared channel hub from **Ratspeak Core on desktop**. |

:::note[Standalone daemons vs. Ratspeak Core]
Headless servers can run standalone **`rnsd-rs`** (`~/.rsReticulum`, ports `37428`/`37429`) and **`lxmd-rs`** (`~/.rsLXMF`), or [headless **`ratspeakd`**](../ratspeak-core/headless.md) managed with `ratspeakctl`. Desktop and mobile users run **Ratspeak Core** (backed by `ratspeakd`, config at `<data>/.ratspeak/identities/<hash>/reticulum/`, ports `37430`/`37431`) paired with **Ratspeak** (the messenger). See [Shared instances and topologies](../networking/shared-instances-and-topologies.md) for how they interact.
:::
