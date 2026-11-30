---
sidebar_label: Protocol interoperability
description: How rsReticulum, rsLXMF, rsLXST, and Ratspeak Handheld interoperate with Python Reticulum, Sideband, and NomadNet.
---

# Protocol interoperability and parity

Ratspeak's Rust protocol stack is engineered for **byte-exact wire interoperability** with Mark Qvist's reference Python implementations of Reticulum, LXMF, and LXST.

## Stack parity matrix

| Ratspeak Rust component | Reference protocol target | Interoperates with |
|---|---|---|
| **`rsReticulum` 1.5.x** | Python Reticulum `1.6.x` | `rnsd`, Sideband, NomadNet, MeshChat, Columba, any Reticulum node |
| **`rsLXMF` 1.5.x** | Python LXMF `1.3.x` | `lxmd` propagation nodes, Sideband, NomadNet, any LXMF client |
| **`rsLXST` 0.4.x** *(experimental)* | Python LXST `0.6.x` | Compatible LXST voice endpoints (Opus / Codec2) |
| **`rsReticulumLite` / `rsLXMFLite`** | `no_std` port of `rsReticulum` / `rsLXMF` | Full Reticulum & LXMF nodes (within embedded Resource/MTU ceilings) |
| **`lrgp-rs` / `lrgp-py`** | `lrgp.v1` over LXMF fields `0xFB`/`0xFD` | Ratspeak & LRGP-enabled clients (plain fallback text on other LXMF clients) |

Live cross-platform interoperability test runs are published at **[interop.ratspeak.org](https://interop.ratspeak.org)**.

## What interoperates — and what is app-specific

- **Always interoperates:** Reticulum identities, announces, routing, Links, Channels, Buffers, Resources, Request/Response, IFAC (with matching bit sizes), network stamps, LXMF Direct / Opportunistic / Propagated (Offline Inbox) delivery, and LXMF stamps/tickets.
- **App-specific extensions:** Features built on top of LXMF fields or hub protocols behave gracefully when talking to other clients:
  - **Markdown formatting & reactions:** Plain text remains readable in Sideband and NomadNet.
  - **LRGP games:** Non-LRGP clients receive a readable fallback text summary instead of an interactive board.
  - **Ratspeak Channels:** Hub-hosted rooms are a Ratspeak/RRC feature rather than private LXMF messaging.
  - **Handheld Legacy QR:** Handhelds offer both Ratspeak contact QRs and `lxma://` Legacy QRs for Sideband, Columba, and MeshChatX.

## Intentional operational differences to know

- **Config directories:** Python Reticulum uses `~/.reticulum/`; standalone `rsReticulum` defaults to `~/.rsReticulum/`; standalone `rsLXMF` defaults to `~/.rsLXMF/`; the Ratspeak app uses app-private `.ratspeak/identities/<hash>/reticulum/`.
- **Shared-instance ports:** Standalone `rnsd-rs` uses `37428`/`37429` (matching Python `rnsd`); the Ratspeak app uses `37430`/`37431` so they don't collide.
- **`ifac_size` units:** From `rsReticulum 1.5.0` onward, `ifac_size` in config files is in **bits** (matching Python Reticulum); convert `1.3.x` byte configs with `rnsd-rs config ifac-units`.

## Next steps

- Compare clients side-by-side in [Ratspeak vs. other clients](../reference/comparison.md).
- Explore the Rust crates in [Developers overview](../developers/overview.md).
