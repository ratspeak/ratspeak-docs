---
sidebar_label: rnsd-rs config
description: Configuration reference for standalone rnsd-rs ([reticulum], [stamps], [filter], [interfaces], storage, and app data paths).
---

# `rnsd-rs` configuration reference

This reference covers standalone **`rsReticulum 1.6.0`**, which follows Reticulum 1.6.2. Keys added after 1.5.0 are marked with the release that added them. For standalone **`rsLXMF 1.6.0`** Offline Inbox (also called a propagation node) settings, see [`lxmd-rs` config reference](lxmd-configuration.md). For everyday app preferences, see [Ratspeak Core Settings](../ratspeak-core/settings.md) and [Ratspeak Settings](../using-ratspeak/settings-and-identity.md).

## Config file locations

`rnsd-rs` reads an INI-style file with nested `[[Interface]]` blocks. An interface starts **only** when its section includes `enabled = yes` or `interface_enabled = yes`.

- Default lookup order on Unix: `/etc/rsReticulum/config`, `~/.config/rsReticulum/config`, `~/.rsReticulum/config`. Pass `--config <dir>` to override.
- Print an annotated starter file with `rnsd-rs --exampleconfig`. Malformed values or failed interfaces stop startup rather than failing silently.

| Section | Purpose |
|---|---|
| `[reticulum]` | Transport forwarding, shared instance, RPC, remote management, discovery, and blackhole sharing. |
| `[stamps]` | Reticulum 1.6.2 network stamp generation and enforcement. |
| `[filter]` | Destination type filters and global `hop_limiter`. |
| `[logging]` | `loglevel` `0`–`8` (starter file `4`; unset defaults to `3`, Notice). |
| `[interfaces]` | One `[[Name]]` sub-block per configured interface. |

## `[reticulum]` block

| Key | Default | Description |
|---|---|---|
| `enable_transport` | `No` | Forward packets and announces for other nodes. A TCP listener alone does **not** enable forwarding. |
| `share_instance` | `Yes` | Allow local tools (`rnstatus-rs`, `rnpath-rs`, `lxmd-rs`) to share this runtime. |
| `instance_name` | `default` | Local socket name when running multiple daemons on one host. |
| `shared_instance_port` / `instance_control_port` | `37428` / `37429` | Local TCP shared-instance data/control ports (**Ratspeak Core** defaults to `37430`/`37431`). |
| `rpc_key` | *(derived)* | Explicit hex key for the local control service. Unset derives it from `storage/transport_identity` (mode `0600`). Treat as an admin secret. |
| `link_mtu_discovery` | `Yes` | Negotiate larger Link packets on fast paths. |
| `enable_remote_management` | `No` | Allow remote status/path/blackhole management from listed identities. |
| `remote_management_allowed` | *(none)* | Comma-separated 32-char identity hashes authorized for remote management. |
| `static_transport_identity` | `No` | Persist transport identity across restarts even when transport is off (useful on remotely managed leaf nodes). A node with transport off needs it to publish a `discoverable` interface. |
| `enable_interface_management` | `Yes` | Allow `rnstatus-rs --attach`, `--detach`, and `--reload`. |
| `respond_to_probes` | `No` | Answer `rnprobe-rs` probes on a transport node's probe destination. |
| `discover_interfaces` | `No` | Collect discovered interface announces (`rnstatus-rs --discovered`). |
| `required_discovery_value` | `16` | Minimum discovery stamp value accepted. |
| `autoconnect_discovered_interfaces` | `0` | Maximum discovered interfaces to auto-connect (`0` disables auto-connect). |
| `autoconnect_unverified_implementations` | `No` | Allow auto-connecting discovered hubs outside Reticulum 1.6.1+ / rsReticulum 1.6.0+. |
| `publish_blackhole` | `No` | Publish this node's blackhole list for peer transport hubs to fetch. |
| `blackhole_sources` | *(none)* | Comma-separated trusted transport hashes to pull blackhole lists from. |
| `blackhole_update_interval` | `60` min | Minutes between blackhole list refreshes from `blackhole_sources` (minimum `2`). |
| `panic_on_interface_error` | `No` | Exit the daemon if a running interface fails. |

## `[stamps]`

Reticulum 1.6.2 adds proof-of-work [stamps](../concepts/stamps-ingress-and-blackholes.md#how-stamps-work) to announces, path requests, and link requests, and enforces them by default. As in Python, the switches below only turn a behavior on: `no` leaves the default in place.

| Key | Default | Description |
|---|---|---|
| `enforce_stamps` | `Yes` | Drop announces, path requests, and link requests whose stamps fall below the required cost. |
| `stamp_destinations` / `stamp_prs` | `Yes` / `Yes` | Stamp outgoing destination announces / path requests. Announces wait until their stamp is ready. |
| `always_stamp_lrs` | `Yes` | Stamp link requests at `lr_cost` even when the destination announced no cost. |
| `destination_cost` / `destination_value` | `23.5` / `25.0` | Required inbound / target outbound announce stamp cost (fractional, max `100`). |
| `pr_cost` / `pr_value` | `15.8` / `15.8` | Required inbound / target outbound path-request stamp cost. |
| `lr_cost` | `12.5` | Fallback link-request stamp cost (max `40`). |
| `lr_stamp_timeout` / `pr_stamp_timeout` | `15` / `15` | Seconds spent generating a link-request or path-request stamp (min `0.02`). |
| `max_workers` | *(unset)* | Most threads one stamp search uses (minimum `1`). |
| `worker_niceness` | `16` | Nice increment for stamp worker threads, `0`–`20` (Linux). |

## `[filter]`

| Key | Default | Description |
|---|---|---|
| `ignored_types` | *(none)* | Destination aspect names (e.g. `nomadnetwork.node`) to drop. |
| `required_only` | `No` | Keep only locally registered aspects and `allowed_types`. |
| `allowed_types` | *(none)* | Aspect names kept when `required_only = yes`. |
| `hop_limiter` | `128` | Drop packets arriving with this many hops or more (`0`–`128`). |

:::warning[`hop_limiter` is read only from `[filter]`]
Uncommenting `# hop_limiter = 16` under `[reticulum]` has **no effect** and logs nothing. Always put global `hop_limiter` under `[filter]` (in `rsReticulum 1.5.1+`, you can also set a per-interface `hop_limiter` inside an interface block, and populate `known_types` / `flagged_types` files in the config directory).
:::

## `[interfaces]` block

### Common interface keys \{#common-interface-keys}
| Key | Description |
|---|---|
| `type` | Driver (`BackboneInterface`, `TCPClientInterface`, `TCPServerInterface`, `AutoInterface`, `UDPInterface`, `I2PInterface`, `RNodeInterface`, `RNodeMultiInterface`, `SerialInterface`, `KISSInterface`, `AX25KISSInterface`, `PipeInterface`, `BLEPeerInterface`). |
| `enabled` / `interface_enabled` | Must be `yes` / `True` for the interface to start. |
| `mode` / `interface_mode` | `full` (default), `access_point`, `roaming`, `boundary`, `gateway`. |
| `network_name` / `passphrase` | IFAC credentials (drops unmatched packets at ingress; separate from E2EE). |
| `ifac_size` | IFAC tag length in **bits** (`128` = 16 bytes). Leave unset unless needed. |
| `announce_cap` | Max percent of bandwidth spent on announces (default `2`). |
| `announce_rate_target` / `announce_rate_grace` / `announce_rate_penalty` | Per-destination announce interval (seconds), tolerated violations, and added penalty (seconds). |
| `ingress_control`, `ic_*` | Burst-holding controls (`ic_new_time`, `ic_burst_freq_new`, `ic_burst_freq`, `ic_pr_burst_freq_new`, `ic_pr_burst_freq`, `ic_burst_hold`, `ic_burst_penalty`, `ic_max_held_announces`, `ic_held_release_interval`). See [Hardening, Firewalls, and Anti-flood](../deployment/hardening-firewalls-and-anti-flood.md#4-reticulum-ingress-control-rate-limits-and-filters). |
| `destination_cost`, `pr_cost`, `hop_limiter` *(1.5.1+)* | Per-interface stamp cost and hop-limit overrides. |
| `bitrate` | Link bitrate in bps for airtime accounting. |

:::warning[Upgrading `ifac_size` from `rsReticulum 1.3`]
`ifac_size` changed from **bytes** (1.3) to **bits** (1.5+, matching Python Reticulum). Convert explicit sizes with:
```bash
rnsd-rs --config ~/.rsReticulum config ifac-units --interface "Friend group" --source-units bytes --write
```
:::

### Interface-specific keys

| Interface type | Primary keys |
|---|---|
| **`BackboneInterface`** | `listen_on` (or `device`), `port` (server); `target_host` / `remote`, `port` (client); `client_limit` *(1.5.1+, default `500`)*, `block_fast_flapping` (`yes`), `fast_flapping_threshold` (`20` s), `fast_flapping_grace` (`5`), `fast_flapping_block_time` (`720` **min**), `prefer_ipv6`. |
| **`TCPClientInterface` / `TCPServerInterface`** | `target_host`, `target_port` (client); `listen_ip`, `listen_port` (server); `kiss_framing`, `i2p_tunneled`. |
| **`AutoInterface`** | `group_id`, `discovery_scope` (`link`, `admin`, `site`, `organisation`, `global`), `discovery_port` (`29716`), `data_port` (`42671`), `devices`, `ignored_devices`. |
| **`UDPInterface`** | `listen_ip`, `listen_port`, `forward_ip`, `forward_port`. |
| **`I2PInterface`** | `connectable`, `peers` (comma-separated `.b32.i2p`), `i2p_sam_host` (`127.0.0.1`), `i2p_sam_port` (`7656`). |
| **`RNodeInterface` / `RNodeMultiInterface`** | `port` (serial path or `tcp://host:port`), `frequency`, `bandwidth`, `txpower`, `spreadingfactor`, `codingrate`, `airtime_limit_short`, `airtime_limit_long` (`vport` and `flow_control` per sub-interface on `RNodeMultiInterface`). |
| **`SerialInterface` / `KISSInterface` / `AX25KISSInterface`** | `port`, `speed` (`9600`), `databits` (`8`), `parity` (`none`), `stopbits` (`1`); KISS adds `preamble`, `txtail`, `persistence`, `slottime`, `id_interval`, `id_callsign`; AX.25 adds `callsign`, `ssid`. |
| **`PipeInterface`** | `command` (executable + args, no shell expansion), `respawn_delay` (`5` s). |
| **`BLEPeerInterface`** *(rsReticulum only, 1.5.3+, builds with Bluetooth)* | `advertise` (`yes`: run the GATT server), `connect` (`yes`: scan and connect out; not both off), `max_peers` (`7`, 1–64 outgoing links), `min_rssi` (dBm, −127 to 0; unset: −85 on phones and Macs, none on Linux and Windows), `adapter` (Linux, e.g. `hci1`). Mode defaults to `gateway`. One per process. See [Bluetooth interfaces](../networking/bluetooth-interfaces.md#without-the-app-rnsd-rs). |

### Discovery keys \{#discovery-keys}
| Key | Description |
|---|---|
| `discoverable` | `yes` announces this listener or radio for network discovery. The node needs `enable_transport = yes` or `static_transport_identity = yes`; otherwise the interface is not published and a warning names it. |
| `discovery_name` | Human-readable name advertised in discovery. |
| `reachable_on` | Public IP or hostname clients dial (required for TCP/Backbone discovery). |
| `announce_interval` | Minutes between discovery announces (default `360`, min `5`). |
| `discovery_stamp_value` | PoW stamp value for discovery announces (default `16`). |

## Storage & identity files

`rnsd-rs` writes state under `<config dir>/storage/` (`transport_identity`, `known_destinations.db`, `cache/announces.db`, `i2p/`), plus optional config-dir files `blocked_ips` *(1.5.1+)*, `known_types`, and `flagged_types`. A raw Reticulum identity is 64 bytes (32-byte X25519 private key + 32-byte Ed25519 seed).

| Component | Identity & config location |
|---|---|
| **Ratspeak Core (`ratspeakd`)** | `<data root>/.ratspeak/identities/<hash>/` (`identity`, `identity.enc`, or `identity.hwid`) + `reticulum/config` (ports `37430`/`37431`). |
| **Standalone `rnsd-rs`** | `~/.rsReticulum/storage/transport_identity` + `~/.rsReticulum/config` (ports `37428`/`37429`). |
| **Standalone `lxmd-rs`** | `~/.rsLXMF/identity` + `~/.rsLXMF/config` — see [`lxmd-rs` config reference](lxmd-configuration.md). |

For **Ratspeak Core 1.0.0** and **Ratspeak 2.0.0**, `<data root>` is `~/Library/Application Support/org.ratspeak.desktop` on macOS, `%APPDATA%\org.ratspeak.desktop` on Windows, `~/.local/share/org.ratspeak.desktop` on Linux, or the path set in `RATSPEAK_DATA_DIR`. **Ratspeak Core** stores its own app preferences separately under `org.ratspeak.core`. On Linux, USB radio permissions use [`70-ratspeak-core.rules`](https://github.com/ratspeak/ratspeak-core/blob/main/src-tauri/resources/linux/70-ratspeak-core.rules) (installed to `/usr/lib/udev/rules.d/70-ratspeak-core.rules` by `.deb` and `.rpm` packages). See [Where your data lives](../getting-started/install-and-platform-setup.md#where-your-data-lives) and [Headless setup](../ratspeak-core/headless.md).
