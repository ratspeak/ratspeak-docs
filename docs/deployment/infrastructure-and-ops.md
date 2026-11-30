---
sidebar_label: Infrastructure overview
description: Entry point for production rnsd-rs, lxmd-rs, Docker, Raspberry Pi, firewall/anti-flood, monitoring, and Channel Hub runbooks.
---

# Infrastructure and operations

Choose the focused runbook that matches what you are operating:

| Runbook | Use it when you want to… |
|---|---|
| [VPS & public backbone](vps-and-backbone.md) | Run an always-on `rnsd-rs` transport hub with `BackboneInterface`, `systemd`, and optional public discovery. |
| [Offline Inbox (`lxmd-rs`)](offline-inbox-lxmd.md) | Host a headless LXMF store-and-forward propagation node paired cleanly with `rnsd-rs`. |
| [Docker & Compose](docker-and-compose.md) | Deploy `rnsd-rs`, `lxmd-rs` (shared network namespace), or an `i2pd` sidecar in containers. |
| [Raspberry Pi gateway](raspberry-pi-gateway.md) | Bridge local LoRa handhelds onto LAN/WAN with an SBC, USB RNode, and optional solar power. |
| [Hardening, Firewalls, and Anti-flood](hardening-firewalls-and-anti-flood.md) | Triage active floods and configure `BackboneInterface` limits, `blocked_ips`, `ufw`/`nftables`, ingress control, filters, stamps, and blackholes. |
| [Monitoring & upgrades](monitoring-and-upgrades.md) | Administer remote nodes over Reticulum, script JSON health checks, back up SQLite safely, and upgrade cleanly. |
| [Hosting a channel hub](hosting-a-channel-hub.md) | Run and moderate a shared Channel Hub from the desktop Ratspeak app. |

:::note[Standalone daemons vs. the Ratspeak app]
Headless servers run **`rnsd-rs`** (`~/.rsReticulum`, ports `37428`/`37429`) and **`lxmd-rs`** (`~/.rsLXMF`). Desktop and mobile users run the **Ratspeak** app (which embeds its own runtime at `.ratspeak/identities/<hash>/reticulum/`, ports `37430`/`37431`). See [Shared instances and topologies](../networking/shared-instances-and-topologies.md) for how they interact.
:::
