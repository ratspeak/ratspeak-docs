---
sidebar_label: Offline Inbox (lxmd-rs)
description: Deploy an always-on Offline Inbox with lxmd-rs (systemd ordering and peering controls), or host one inside Ratspeak Core.
---

# Offline Inbox (`lxmd-rs`)

Run `lxmd-rs` alongside `rnsd-rs` to host a dedicated **Offline Inbox** (also called a propagation node).

## Hosting and client controls in Ratspeak Core and Ratspeak

- **Built-in Offline Inbox (Ratspeak Core):** Turn on **Host an Offline Inbox** in **Ratspeak Core → Hosting → Offline Inbox** (see [Ratspeak Core hosting](../ratspeak-core/hosting.md)). This is not available on iPhone and iPad or for hardware-key identities. **Stamp cost** ranges from `13` to `26` (default `22.5`). With **Developer mode** enabled, **Stamp tolerance** ranges from `0` to `6` (default `3`). For a dedicated server, follow the `lxmd-rs` steps below (or run [headless `ratspeakd`](../ratspeak-core/headless.md)).
- **Pinning an Offline Inbox (Ratspeak):** To choose a specific Offline Inbox for your identity, open **Ratspeak → Settings → Offline Inbox → Manual** (this setting lives in Ratspeak, not Ratspeak Core).
- **Inbound message stamps (Ratspeak):** To require stamps on direct inbound messages sent to you, open **Ratspeak → Settings → Offline Inbox → Stamp protection → Require stamps** (default off).

## 1. Prerequisites

Start `rnsd-rs` first with `share_instance = yes` (see [VPS & public backbone](vps-and-backbone.md)). `lxmd-rs` attaches to `rnsd-rs` over the local shared instance so both daemons share one set of network interfaces.

## 2. Create `~/.rsLXMF/config`

Inspect all defaults anytime with `lxmd-rs --exampleconfig`. A solid production starting config:

```ini
[propagation]
  enable_node = yes
  node_name = Example Offline Inbox
  announce_at_start = yes
  announce_interval = 360
  autopeer = yes
  autopeer_maxdepth = 6

  # Storage & payload limits
  message_storage_limit = 500
  propagation_message_max_accepted_size = 256
  propagation_sync_max_accepted_size = 10240

  # Spam & sync controls (rsLXMF 1.6.0 defaults)
  propagation_stamp_cost_target = 22.5
  propagation_stamp_cost_flexibility = 3.0
  propagation_stamp_throttle = 5
  peering_cost = 23.2
  remote_peering_cost_max = 31.5
  max_peers = 20
  max_inbound_syncs = 3
  sequential_pn_stamp_validation = yes

  # Optional: restrict retrieval to ~/.rsLXMF/allowed or allow remote admin
  auth_required = no
  # control_allowed = <admin_identity_hash>

[lxmf]
  display_name = Example Node
  announce_at_start = no

[logging]
  loglevel = 4
```

### Stamp costs

Every message handed to your inbox carries a [stamp](../concepts/stamps-ingress-and-blackholes.md#how-stamps-work) that the sender's device makes. `propagation_stamp_cost_target` sets its cost, `22.5` by default and at least `13`; `lxmd-rs` accepts stamps down to the target minus `propagation_stamp_cost_flexibility`. Each step up doubles the work for every sender: a phone or computer barely notices `22.5`, while a handheld takes about a minute on average. Other inboxes that peer with yours make a peering key at `peering_cost` (`23.2`), and yours spends up to `remote_peering_cost_max` (`31.5`) to peer with them.

Stamps are enforced without extra settings. `rnsd-rs` 1.6.0 also enforces Reticulum's network stamps by default, so announces, path requests, and link requests to the node need theirs.

## 3. First test run and Offline Inbox address

```bash
lxmd-rs --config ~/.rsLXMF --rnsconfig ~/.rsReticulum --propagation-node
```

Derive the **32-character propagation destination hash** (this is the Offline Inbox address users paste into Ratspeak — it differs from the raw identity hash and from `lxmf.delivery`):

```bash
rnid-rs -i ~/.rsLXMF/identity -H lxmf.propagation
```

Test by pinning that hash in **Ratspeak** (**Settings → Offline Inbox → Manual**, not Ratspeak Core), sending a message to an offline recipient, and confirming pickup when they reconnect.

## 4. Production `systemd` unit (with `rnsd-rs` readiness check)

:::danger[Always wait for `rnsd-rs` before starting `lxmd-rs`]
If `rnsd-rs` is not listening yet, `lxmd-rs` (or `lxmd-rs --status`) will start its own shared instance and claim the interfaces — causing a later `rnsd-rs` to attach as a client instead. Use `rnstatus-rs` in `ExecStartPre`: it never starts an instance and exits non-zero until `rnsd-rs` is ready.
:::

Create `/etc/systemd/system/lxmd-rs.service` running as the **same user** as `rnsd-rs` (so it can read `storage/transport_identity` for the shared-instance RPC key):

```ini
[Unit]
Description=LXMF Propagation Daemon (lxmd-rs)
Requires=rnsd-rs.service
After=rnsd-rs.service

[Service]
Type=simple
User=operator
ExecStartPre=/bin/sh -c 'until /usr/local/bin/rnstatus-rs --config /home/operator/.rsReticulum >/dev/null 2>&1; do sleep 2; done'
ExecStart=/usr/local/bin/lxmd-rs --config /home/operator/.rsLXMF --rnsconfig /home/operator/.rsReticulum --service
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now lxmd-rs
```

## 5. Day-2 operations & backups

```bash
# Check status and peers locally
sudo -u operator lxmd-rs --config /home/operator/.rsLXMF --rnsconfig /home/operator/.rsReticulum --status
sudo -u operator lxmd-rs --config /home/operator/.rsLXMF --rnsconfig /home/operator/.rsReticulum --peers

# Remote administration (when control_allowed includes your admin_id hash)
lxmd-rs --remote <pn_hash> --identity ~/.rsReticulum/admin_id --status
lxmd-rs --remote <pn_hash> --identity ~/.rsReticulum/admin_id --sync <peer_pn_hash>
```

Back up **both** `~/.rsReticulum` and `~/.rsLXMF` (which holds its own `identity`, message store, and `storage/lxmf/state.db`) after stopping the services cleanly.

### Moving an older message store

A message store from before `lxmd-rs` 1.4 needs a one-time offline migration before the node can host. Stop every program that writes the store, including service supervisors and scheduled restarts, then run:

```bash
lxmd-rs --config ~/.rsLXMF --migrate-propagation-store --propagation-writers-stopped
```

`--propagation-writers-stopped` confirms that those writers are stopped. The old store is kept aside, and an interrupted run resumes with the same command. See the [propagation store migration guide](https://github.com/ratspeak/rsLXMF/blob/v1.6.0/api/migrations/relay-store-v2.md).

## Next steps

- Configure the built-in Offline Inbox in [Ratspeak Core hosting](../ratspeak-core/hosting.md).
- Harden stamp and sync thresholds in [Hardening, Firewalls, and Anti-flood](hardening-firewalls-and-anti-flood.md#6-lxmf-propagation-throttling-lxmd-rs).
- See every `lxmd-rs` key (including `lxmd-rs` extensions) in [`lxmd-rs` config reference](../reference/lxmd-configuration.md).
