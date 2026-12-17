---
sidebar_label: Shared instances & topologies
description: Understand Ratspeak Core (ratspeakd) vs. standalone rnsd-rs/lxmd-rs shared instances, port separation, and core Reticulum network topologies.
---

# Shared instances and network topologies

Reticulum lets multiple programs on the same machine share one network runtime (one set of interfaces, routing tables, and transport engine) over a local socket — called a **shared instance**.

On desktop and mobile, install both **Ratspeak Core** and **Ratspeak**. Ratspeak (the messenger) talks to Ratspeak Core's background host (`ratspeakd`) over a local socket (Ratspeak Core's host IPC), while `ratspeakd` owns the Reticulum instance, identities, and interfaces. That host IPC is separate from Reticulum's shared-instance interface: by default `ratspeakd` sets `share_instance = No`, and you can either share its Reticulum instance with other local Reticulum apps or attach `ratspeakd` to an external `rnsd-rs` or Python `rnsd`. See [Ratspeak Core overview](../ratspeak-core/overview.md) and [Headless `ratspeakd`](../ratspeak-core/headless.md).

## Ratspeak Core vs. standalone `rnsd-rs` / `lxmd-rs` \{#ratspeak-app-vs-standalone-rnsd-rs--lxmd-rs}

| Aspect | Ratspeak Core (`ratspeakd`) | Standalone `rnsd-rs` + `lxmd-rs` |
|---|---|---|
| **Config directory** | `<data>/.ratspeak/identities/<hash>/reticulum/` | `~/.rsReticulum/` and `~/.rsLXMF/` |
| **Shared-instance ports** | `37430` (data) / `37431` (control), off until shared | `37428` (data) / `37429` (control) |
| **Who owns hardware/TCP interfaces** | `ratspeakd`, configured in Ratspeak Core **Network** or via `ratspeakctl` | `rnsd-rs` owns them via `config` |
| **How Ratspeak connects** | Local host IPC socket to `ratspeakd` | Through `ratspeakd` attached to `rnsd-rs` as **Another app** |
| **Best for** | Everyday desktop and mobile devices (paired with Ratspeak), plus headless `ratspeakd` hosts | Always-on VPS hubs, Raspberry Pi gateways, and headless Offline Inboxes |

Because the default ports and directories are separate, desktop Ratspeak Core (`ratspeakd`) and a standalone `rnsd-rs` can coexist on the same host without colliding — unless both try to open the same TCP listener port or the same USB serial radio.

## Common deployment topologies

### Desktop or mobile with Ratspeak Core

```mermaid
flowchart LR
    classDef rsAccent stroke-width:1.5px
    classDef rsMuted stroke-width:1.25px

    RS["<b>Ratspeak</b><br/>Messenger"] <-->|"Host IPC<br/>(local socket)"| CORE["<b>ratspeakd</b><br/>Ratspeak Core<br/>127.0.0.1:37430–37431 when shared"]:::rsAccent
    CLI["<b>Local Reticulum Apps</b><br/>rnstatus · rnpath · rngit"]:::rsMuted <-->|"Shared instance<br/>(optional)"| CORE
```

### Single server (shared instance)

```mermaid
flowchart LR
    classDef rsAccent stroke-width:1.5px
    classDef rsMuted stroke-width:1.25px

    LXMD["<b>lxmd-rs</b><br/>Offline Inbox"] <-->|"Local RPC"| RNS["<b>rnsd-rs</b><br/>Owns TCP &amp; LoRa<br/>127.0.0.1:37428–37429"]:::rsAccent
    CLI["<b>CLI Tools</b><br/>rnstatus · rnpath · rngit"]:::rsMuted <-->|"Local RPC"| RNS
```

### LoRa-to-IP community gateway

```mermaid
flowchart LR
    classDef rsAccent stroke-width:1.5px
    classDef rsMuted stroke-width:1.25px

    HH["<b>Handheld</b><br/>LoRa RF"]:::rsMuted <-->|"LoRa"| PI["<b>Raspberry Pi</b><br/>LoRa: gateway<br/>WAN: boundary"]
    PI <-->|"TCP"| VPS["<b>VPS Hub</b><br/>Backbone<br/>(gateway)"]:::rsAccent
```

### RNode-over-TCP vs. Reticulum `TCPClientInterface`

These two TCP connections are frequently confused:

```mermaid
flowchart LR
    classDef rsAccent stroke-width:1.5px
    classDef rsWarn stroke-width:1.5px

    A["<b>Ratspeak Core</b><br/>or rnsd-rs"] -->|"TCPClientInterface<br/>Reticulum HDLC packets"| B["<b>Remote rnsd-rs / Hub</b><br/>Public or private node (:4242)"]:::rsAccent
    C["<b>Ratspeak Core</b><br/>or rnsd-rs"] -->|"RNodeInterface (tcp://)<br/>KISS radio control stream"| D["<b>Networked RNode Bridge</b><br/>Private LAN / VPN radio control"]:::rsWarn
```

- Use **`TCPClientInterface` / `BackboneInterface`** to join another Reticulum node over the internet or LAN.
- Use **`RNodeInterface` over TCP (`tcp://host:port`)** only to drive a raw networked RNode radio bridge (keep that control socket private on your LAN/VPN). Default desktop Ratspeak Core builds omit `rnode-tcp`; see [RNode over TCP](lora-and-rnode.md#rnode-over-tcp).

## Sharing Ratspeak Core with other local apps

To let other Reticulum tools on the same machine share `ratspeakd`'s interfaces (ports `37430` / `37431` by default):

1. In **Ratspeak Core**, open **Settings → Developer** and turn on **Developer mode** to reveal **Reticulum on this device**.
2. Keep **Run by** set to **Ratspeak Core**, turn on **Share with local apps**, and select **Apply changes**.
3. Select **Copy access…** to export the local connection JSON and RPC key for the other app.

Shared local instances are not supported on iPhone and iPad; see [Ratspeak Core on iPhone and iPad](../ratspeak-core/iphone-and-ipad.md).

## Attaching Ratspeak Core to another local Reticulum instance \{#attaching-ratspeak-to-another-local-reticulum-instance}

If `rnsd-rs` (or Python `rnsd`) already runs on your computer and owns your LoRa radios or Backbone connections, Ratspeak Core can attach to it as a shared-instance client:

1. In **Ratspeak Core**, open **Settings → Developer** and turn on **Developer mode** to reveal **Reticulum on this device**.
2. Under **Run by**, select **Another app**.
3. Enter the owner instance's connection details (TCP ports or Unix socket, instance name, and **RPC key (hex)**) — or paste its **Access configuration (JSON)** and select **Load configuration**.
4. Choose **Test connection**, then **Apply changes** (interrupts live calls and transfers).

While attached to another instance, that daemon owns interfaces and transport forwarding; Ratspeak Core keeps its saved interface list for whenever you switch **Run by** back to **Ratspeak Core**. Ratspeak (the messenger) keeps talking to `ratspeakd` over host IPC as usual.

:::warning[Protect shared-instance access configurations]
**Share with local apps → Copy access…** exports an administrative control key. Never paste that JSON or RPC key into a public support channel or issue tracker.
:::

## Running multiple isolated instances on one host

Give each standalone daemon its own `--config` directory and distinct `shared_instance_port` / `instance_control_port` (or `instance_name` on Unix sockets):

```ini
# ~/.rsReticulum-testnet/config
[reticulum]
  share_instance = yes
  shared_instance_port = 38428
  instance_control_port = 38429
```

Query that instance with `rnstatus-rs --config ~/.rsReticulum-testnet`.

## Next steps

- Configure interfaces in [Ratspeak Core network](../ratspeak-core/network.md) or [Ratspeak Core settings](../ratspeak-core/settings.md).
- Run `ratspeakd` without a window in [Headless `ratspeakd`](../ratspeak-core/headless.md).
- Deploy a VPS hub in [VPS & public backbone](../deployment/vps-and-backbone.md).
- Run `lxmd-rs` alongside `rnsd-rs` in [Offline Inbox (`lxmd-rs`)](../deployment/offline-inbox-lxmd.md).
