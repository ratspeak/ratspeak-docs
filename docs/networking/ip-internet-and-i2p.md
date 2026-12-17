---
sidebar_position: 5
description: Configure TCP, AutoInterface, BackboneInterface, UDPInterface, I2PInterface, and IFAC in standalone rsReticulum, plus public Ratspeak servers in Ratspeak Core.
---

# IP, LAN and I2P

Use TCP for a known host, AutoInterface for local discovery, or I2P when you have an I2P router and want an overlay path. The examples below target **rsReticulum 1.6.0**. Add them under `[interfaces]`; configure app-managed interfaces through [Ratspeak Core's **Network** controls](../ratspeak-core/network.md) instead.

A listener alone does not forward for other nodes. Enable transport deliberately when building infrastructure, and check [Configuration reference](../reference/configuration-reference.md) for paths and defaults. The [Reticulum manual](https://reticulum.network/manual/interfaces.html) describes the Python implementation; version-specific Rust behavior can differ.

## TCPClientInterface

A simple outbound TCP socket — what you use to dial a public Ratspeak server, another public hub, or a friend's transport node.

```ini
[[Emerald]]
  type = TCPClientInterface
  enabled = yes
  target_host = 2.ratspeak.org
  target_port = 4242
```

`target_host` and `target_port` are required. Both ends must agree on framing: ordinary Reticulum TCP uses HDLC-style frames; set `kiss_framing = yes` only when the remote endpoint expects KISS. The client retries a lost connection, subject to its reconnect settings.

Set `i2p_tunneled = yes` on a `TCPClientInterface` whose connection runs through an I2P tunnel: it gets I2P's longer socket timeouts, as in Python Reticulum. For a direct I2P setup, use `I2PInterface` below.

## TCPServerInterface

Accepts inbound TCP connections. Run this on a host with a routable address (or behind a port-forward).

```ini
[[Inbound]]
  type = TCPServerInterface
  enabled = yes
  listen_ip = 0.0.0.0
  listen_port = 4242
  mode = gateway
```

`listen_ip` defaults to `0.0.0.0` (all IPv4 interfaces). Choose the intended bind address and allow the port through any relevant firewall/NAT. IPv6 availability and dual-stack behavior depend on the host; verify the address actually listening rather than assuming `::` also accepts IPv4.

`mode = gateway` is a topology choice for a client-facing gateway. It does not turn on transport forwarding by itself. See [Network interfaces](interfaces-overview-and-design.md#interface-modes) before changing modes.

## AutoInterface — zero-config LAN

AutoInterface discovers compatible peers using IPv6 multicast and carries their packets over UDP. It does not need a manually entered peer list or a DHCP lease, but link-local IPv6 and local peer traffic must work.

```ini
[[LAN]]
  type = AutoInterface
  enabled = yes
  group_id = home
```

Discovery rides UDP **29716**, data rides UDP **42671** — both must be open on the host firewall. Nodes only see each other if their `group_id` matches; different group names separate discovery groups, but are not secret access credentials. `discovery_scope` (default `link`) accepts `link`, `admin`, `site`, `organisation`, or `global` and selects the IPv6 multicast scope. Broader scopes also require suitable multicast routing; changing this value does not create it. `discovery_port` and `data_port` override the defaults if those ports are in use. `devices` whitelists specific NICs (`eth0`, `wlan0`); `ignored_devices` blacklists them.

Failure modes are predictable: managed switches that drop multicast, hotel/captive-portal Wi-Fi that isolates clients, and VPNs that do not carry the required IPv6 multicast can prevent discovery. On those networks, fall back to TCP.

## BackboneInterface — high-throughput WAN

Backbone is HDLC-framed TCP with connection management intended for infrastructure. It can communicate with ordinary Reticulum TCP peers using the same framing. Capacity depends on hardware, OS limits and traffic; there is no fixed supported peer count in this guide. It runs on **Linux, macOS, and Windows desktop**; Linux additionally gets `TCP_USER_TIMEOUT` for fast detection of stuck connections. Mobile builds (Android, iPhone, and iPad) hide Backbone in Ratspeak Core's UI — use `TCPClientInterface` there (note that iPhone and iPad do not support hosting servers; see [Ratspeak Core on iPhone and iPad](../ratspeak-core/iphone-and-ipad.md)).

```ini
[[Backbone]]
  type = BackboneInterface
  enabled = yes
  listen_on = 0.0.0.0
  port = 4242
  mode = gateway
```

`listen_on` and `port` set the bind address. `target_host` (or its alias `remote`) selects client mode instead of listening; supply the host separately from `port`. Use another interface block when you need both a listener and an outbound connection. Use Backbone when you're a transport node fanning out to many clients, or when TCP is measurably the bottleneck. In the Ratspeak Core desktop UI, Backbone surfaces as an opt-in toggle (**Use Backbone**) when adding a server connection, and as a **Server type** option (**Backbone**) when hosting a server under **Hosting → Servers** ([Ratspeak Core hosting](../ratspeak-core/hosting.md)).

## UDPInterface

UDP carries packets without a TCP session. This example sends to a known peer; its receiver needs a matching listener and a return path.

```ini
[[Peer over UDP]]
  type = UDPInterface
  enabled = yes
  listen_ip = 0.0.0.0
  listen_port = 4242
  forward_ip = 10.0.0.5
  forward_port = 4242
```

Do not turn this into a multicast recipe by changing both addresses: multicast group membership and interface selection need their own supported implementation. Use AutoInterface for the LAN discovery/multicast path. With no forward address, this standalone UDP interface does not transmit outgoing packets.

## I2PInterface — IP-hiding transport

`I2PInterface` carries Reticulum through an I2P SAM session. It addresses an I2P destination instead of connecting directly to the remote node’s clearnet IP. Private LXMF encryption still applies above that carrier; I2P does not hide activity from every observer.

Start an I2P router (such as `i2pd`) with its SAM bridge enabled first (default `127.0.0.1:7656`):

```bash
# Debian / Ubuntu
sudo apt update && sudo apt install -y i2pd
# Confirm sam.enabled = true in /etc/i2pd/i2pd.conf, then:
sudo systemctl enable --now i2pd

# Verify SAM is listening locally (keep 7656 bound to 127.0.0.1)
ss -tlnp | grep 7656
```

Then add `I2PInterface` under `[interfaces]`:

```ini
[[I2P]]
  type = I2PInterface
  enabled = yes
  connectable = yes
  # Add real peer addresses supplied by their operators:
  # peers = PEER_ADDRESS.b32.i2p
```

`connectable = yes` accepts inbound. Share the interface's `.b32.i2p` address with peers: `rnstatus-rs` shows it as I2P B32 once the SAM session is up, and the log prints it at `loglevel = 5` or higher. `peers` is a comma-separated list of `.b32.i2p` addresses to dial. `i2p_sam_host` and `i2p_sam_port` select a different SAM endpoint. Keep that control API protected; it is not a public Reticulum listener.

The address comes from a key Reticulum creates on first start in `storage/i2p/` under the config directory. Its file name depends on the interface's name and the transport identity, so renaming the interface or replacing the transport identity gives the node a new address that peers must be told. Back the file up with the identities.

Tunnel startup and performance depend on the I2P router and its peers. Confirm that SAM is reachable and the tunnel establishes before debugging Reticulum path discovery. Offline Inbox can help with asynchronous messaging, but cannot remove the underlying latency or guarantee availability.

## IFAC — per-interface authentication

IFAC can restrict an interface to peers with matching credentials. Set `network_name` and `passphrase` on every node that should join — packets without a matching IFAC signature are dropped at ingress before the protocol sees them.

```ini
[[Private TCP]]
  type = TCPServerInterface
  enabled = yes
  listen_ip = 0.0.0.0
  listen_port = 4242
  network_name = our-mesh
  passphrase = REPLACE_WITH_YOUR_SHARED_SECRET
```

Replace the example passphrase on every participating node; do not use the published placeholder as a secret. Leave `ifac_size` unset unless you need an explicit value. It is in **bits**, as in the Python manual. rsReticulum 1.3.0 read it as bytes, so convert an older file before reusing its size; see [Configuration reference](../reference/configuration-reference.md#common-interface-keys).

IFAC authenticates interface packets. It is not end-to-end encryption, and it does not hide a TCP listener or protect every service on the host. Private LXMF payloads remain encrypted above it.

## Public Ratspeak TCP servers

A reachable public TCP server can supply a path to other destinations it knows; it does not guarantee reachability to every Reticulum user. In Ratspeak Core, the public Ratspeak servers are labeled by friendly names:

| Name | Endpoint |
|---|---|
| Ruby | `1.ratspeak.org:4141` |
| Emerald | `2.ratspeak.org:4242` |
| Diamond | `3.ratspeak.org:4343` |

Ratspeak Core also recognizes the legacy endpoint `rns.ratspeak.org:4242` as Emerald.

Diamond has stricter protection than Ruby and Emerald. Having 50 remote peers connected through you, or more than 20 connections from the same IP address, gets you banned: 24 hours the first time, 7 days the next, and 30 days each time after that. Staying within these limits brings it back down. Ratspeak Core shows this before you join Diamond.

In Ratspeak Core's **Network → Internet** card, these three come first. Community servers, run by third parties, are listed under **Unofficial**: Apollo RNS, Beleth, MichMesh, One-Big-Network, RMAP, Swiss RNS, UTN Oregon, and Washmesh. Their operators can see your IP address. **Add your own server** connects to any other address and port.

Other public Reticulum hubs are independent of Ratspeak:

- For wider Reticulum connectivity, use the current Reticulum connect/backbone information at [reticulum.network/connect.html](https://reticulum.network/connect.html) or a community directory you trust.

For a network you depend on, choose infrastructure and alternate paths you can test and maintain. A public server may be unavailable. See [Infrastructure & Ops](../deployment/infrastructure-and-ops.md) for operating your own transport node.
