---
sidebar_label: Protocol interoperability
description: Wire-level interoperability between rsReticulum, rsLXMF, rsLXST, Ratspeak Handheld, and Python Reticulum, Sideband, and NomadNet.
---

# Protocol interoperability and parity

Ratspeak's Rust protocol stack is engineered and continuously tested for **byte-exact wire interoperability** with Mark Qvist's reference Python implementations of Reticulum, LXMF, and LXST.

## Stack parity matrix

| Ratspeak Rust component | Reference protocol target | Interoperates with |
|---|---|---|
| **`rsReticulum` 1.6.0** | Python Reticulum `1.6.2` | `rnsd`, Sideband, NomadNet, MeshChat, Columba, any Reticulum node |
| **`rsLXMF` 1.6.0** | Python LXMF `1.3.2` with Reticulum `1.6.2` | `lxmd` propagation nodes, Sideband, NomadNet, any LXMF client |
| **`rsLXST` 0.6.0** *(experimental)* | Python LXST `0.6.0` | Compatible LXST voice endpoints (Opus / Codec2) |
| **`rsReticulumLite` / `rsLXMFLite` 0.2.0** | `no_std` port of `rsReticulum` 1.6.0 / `rsLXMF` 1.6.0 (Handheld `2.4.0`) | Full Reticulum & LXMF nodes (within the 3,659 B local Resource ceiling) |
| **`lrgp-rs` / `lrgp-py`** | `lrgp.v1` over LXMF fields `0xFB`/`0xFD` | Ratspeak & LRGP-enabled clients (plain fallback text on other LXMF clients) |

Continuous cross-platform interoperability results between Rust and Python nodes are published live at **[interop.ratspeak.org](https://interop.ratspeak.org)**. Parity checks validate both **byte-exact cryptographic/packet test vectors** and **live end-to-end exchanges** against real Python `rnsd` and `lxmd` processes.

## Feature-by-feature interoperability

| Capability | Ratspeak ↔ Sideband / NomadNet | Ratspeak ↔ Python `rnsd` / `lxmd` | Ratspeak ↔ Handheld `2.4.0` |
|---|---|---|---|
| Identities, announces, routing, ratchets | Full | Full | Full |
| Links, Channels, Buffers, Request/Response | Full | Full | Links & bounded Resources (≤ 3,659 B local) |
| LXMF Direct, Opportunistic & Propagated delivery | Full | Full | Full (client propagation wrap/fetch) |
| Network stamps (`1.6.2`) & LXMF stamps/tickets (`1.3.2`) | Full (fractional `f64` costs) | Full | Supported via resumable stamp jobs |
| Contact QR exchange | Ratspeak QR + `lxma://` Legacy QR | N/A | Both Ratspeak QR and `lxma://` Legacy QR |
| Markdown formatting & message reactions | Plain text readable everywhere; rich rendering in Ratspeak | Stored opaquely | Plain text readable |
| LRGP turn-based games | Readable text fallback (e.g. `[LRGP TTT] Move 3`) | Stored opaquely | Readable text fallback |
| Channels (hub-hosted group rooms) | Hub/RRC room protocol (separate from private LXMF) | Uses Reticulum Links | N/A |

## Key version & format transitions to watch

- **`ifac_size` units (`rsReticulum 1.5.0+`):** `ifac_size` in INI configs is now in **bits** (matching Python Reticulum; e.g. `128` = 16 bytes). Earlier `rsReticulum 1.3.x` configs used bytes — convert them with `rnsd-rs config ifac-units`.
- **Network stamps enforced (`rsReticulum 1.6.0+`):** As in Reticulum 1.6.2, announces, path requests, and link requests are checked against their stamp costs, and link requests are always stamped. Embedders that must accept unstamped traffic set their own `StampPolicy`.
- **LXMF stamp form (`rsLXMF 1.6.0+`):** Message, propagation, and peering stamps are made over the material itself, as in LXMF 1.3.2. The expanded form is still accepted. Default costs follow LXMF 1.3.2: propagation 22.5, peering 23.2, and remote peering up to 31.5.
- **Discovery auto-connect (`rsReticulum 1.6.0+`):** `rnsd-rs` auto-connects to discovered Backbone hubs announced by Reticulum 1.6.1 or later, or rsReticulum 1.6.0 or later. A discoverable interface is published only from a transport instance or one with `static_transport_identity = yes`.
- **SQLite state stores (`1.5.0+`):** `rsReticulum` (`storage/known_destinations.db`, `storage/cache/announces.db`) and `rsLXMF` (`storage/lxmf/state.db`) use the same SQLite persistence formats as Python Reticulum 1.6.x and LXMF 1.3.x.
- **Bluetooth Peer UUID (historical `1.1.0` change):** The BLE Peer GATT service UUID changed in legacy Ratspeak `1.1.0` (`13370001-c7cb-4de2-98de-5d87fa06443d`). Both devices must run Ratspeak Core `1.0.0+` (or legacy Ratspeak `1.1.0+`) to discover each other over Bluetooth Peer. The wire protocol is in [Bluetooth Peer protocol](bluetooth-peer-protocol.md).
- **LXMF MessagePack fields (`set_msgpack_field`):** Structured fields (`0xFB`/`0xFD` for LRGP, `FIELD_TICKET`, `FIELD_REACTION`, `FIELD_RESULTS`) must be encoded as native MessagePack types rather than binary byte blobs to interoperate with Python LXMF.

## Intentional operational differences

To allow Ratspeak Core, standalone Rust daemons, and Python Reticulum to coexist cleanly on the same machine without clobbering files or ports, default storage roots and shared-instance ports are intentionally distinct:

| Runtime | Default config / data directory | Default shared-instance ports |
|---|---|---|
| **Python `rnsd` / `lxmd`** | `~/.reticulum/` and `~/.lxmd/` | `37428` / `37429` |
| **Standalone `rnsd-rs` / `lxmd-rs`** | `~/.rsReticulum/` and `~/.rsLXMF/` | `37428` / `37429` |
| **Ratspeak Core** | `<app data>/.ratspeak/identities/<hash>/reticulum/` | `37430` / `37431` |

Pass `--config <dir>` to standalone tools to point them at any directory, or attach Ratspeak Core to an existing `rnsd` / `rnsd-rs` daemon via [Shared instances & topologies](../networking/shared-instances-and-topologies.md).

## Next steps

- Compare apps side-by-side in [Ratspeak vs. other clients](../reference/comparison.md).
- Explore the Rust crates in [Developers overview](../developers/overview.md).
