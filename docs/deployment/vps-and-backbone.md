---
sidebar_label: VPS & public backbone
description: Deploy an always-on rsReticulum transport hub with BackboneInterface, systemd, firewalling, and public interface discovery.
---

# VPS transport and public backbone

Run `rnsd-rs` on a VPS to provide an always-on Reticulum transport hub for your friends, community mesh, or public discovery.

## 1. Install `rnsd-rs` and create an unprivileged user

Download the `rsReticulum` release binaries (`rnsd-rs`, `rnstatus-rs`, `rnpath-rs`, `rnprobe-rs`, `rnid-rs`) for your server architecture, verify checksums, and place them in `/usr/local/bin/`.

```bash
sudo useradd --system --create-home --shell /usr/sbin/nologin operator
sudo -u operator mkdir -p /home/operator/.rsReticulum
```

## 2. Configure `BackboneInterface` + optional discovery

Create `/home/operator/.rsReticulum/config`:

```ini
[reticulum]
  enable_transport = yes
  share_instance = yes
  shared_instance_port = 37428
  instance_control_port = 37429

[logging]
  loglevel = 4

[filter]
  hop_limiter = 16

[interfaces]
  [[Public Backbone]]
    type = BackboneInterface
    enabled = yes
    mode = gateway
    listen_on = 0.0.0.0
    port = 4242

    # Abuse & flood guardrails (see Hardening, Firewalls, and Anti-flood)
    client_limit = 250
    block_fast_flapping = yes
    announce_cap = 2
    announce_rate_target = 3600
    announce_rate_grace = 6
    announce_rate_penalty = 7200

    # Optional: advertise this hub for automatic discovery
    # discoverable = yes
    # discovery_name = Region A Public Entrypoint
    # reachable_on = backbone.example.org
    # announce_interval = 720
    # discovery_stamp_value = 24
```

- Replace `backbone.example.org` with your real public hostname or IP if enabling discovery.
- A discoverable interface is published only by a node with `enable_transport = yes`, as here, or with `static_transport_identity = yes`. Otherwise `rnsd-rs` logs a warning naming the interface and does not publish it.
- Keep `mode = gateway` on discoverable listeners (otherwise `rnsd-rs` coerces it to Gateway mode on startup).
- For a private friend-group hub, omit `discoverable` and add `network_name` + a strong `passphrase` (IFAC).

## 3. Create the `systemd` service

Create `/etc/systemd/system/rnsd-rs.service`:

```ini
[Unit]
Description=Reticulum Transport Daemon (rnsd-rs)
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=operator
ExecStart=/usr/local/bin/rnsd-rs --config /home/operator/.rsReticulum --service
Restart=on-failure
RestartSec=5
LimitNOFILE=65536
MemoryMax=1G

[Install]
WantedBy=multi-user.target
```

Enable and start it:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now rnsd-rs
sudo systemctl status rnsd-rs
```

## 4. Open the firewall and verify

Allow **only** your Reticulum listener port (and SSH) — keep `37428`/`37429` strictly local:

```bash
sudo ufw allow 4242/tcp comment 'Reticulum Backbone'
sudo -u operator rnstatus-rs --config /home/operator/.rsReticulum
sudo -u operator tail -n 50 /home/operator/.rsReticulum/logfile
```

To verify discovery from a second node, set `discover_interfaces = yes` in `[reticulum]`, restart, and run `rnstatus-rs --discovered` (or `rnstatus-rs -D` for ready-to-paste client configs).

A node with `autoconnect_discovered_interfaces` set connects on its own only to Backbone hubs announced by Reticulum 1.6.1 or later, or rsReticulum 1.6.0 or later, unless it sets `autoconnect_unverified_implementations = yes`. See [`[reticulum]`](../reference/configuration-reference.md#reticulum-block).

## Next steps

- Layer anti-flooding, `nftables` caps, and blackholes in [Hardening, Firewalls, and Anti-flood](hardening-firewalls-and-anti-flood.md).
- Add an Offline Inbox alongside `rnsd-rs` in [Offline Inbox (`lxmd-rs`)](offline-inbox-lxmd.md).
