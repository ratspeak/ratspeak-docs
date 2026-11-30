---
sidebar_label: Overview & crate map
description: Map of Ratspeak Rust crates, stability tiers, Cargo.toml dependency pinning, rustdoc generation, and licensing rules.
---

# Developers overview and crate map

The Ratspeak ecosystem is built as modular Rust workspaces (edition 2024, resolver 2; `src-tauri` uses edition 2021 for Tauri v2). Every protocol crate is engineered for byte-exact wire interoperability with Python Reticulum and LXMF.

## Ecosystem crate & repository map

| Repository | Role | MSRV | Stability / Audience | License |
|---|---|---:|---|---|
| [`rsReticulum`](rsreticulum.md) | Core Reticulum protocol (`rns-crypto`, `rns-wire`, `rns-identity`, `rns-transport`, `rns-link`, `rns-protocol`, `rns-interface`, `rns-runtime`, `rns-tools`, `rns-git`, `rns-ratkey`) | `1.89+` | Canonical facade `rns_runtime::prelude`; lower crates provisional | Reticulum License |
| [`rsLXMF`](rslxmf.md) | LXMF messaging & propagation (`lxmf-core`, `lxmf-tools`) | `1.89+` | Canonical facade `lxmf_core::message_api`; router/delivery provisional | Reticulum License |
| [`rsLXST`](rslxst.md) | Voice/media transport (`lxst-core`, `lxst-rns`, `lxst-telephony`, `lxst-embedded`, `lxst-codec2`) | `1.89+` (`1.87+` embedded) | Experimental; **Ratspeak-only non-commercial license** | LXST License |
| [`lrgp-rs`](lrgp.md) / `lrgp-py` | Peer-to-peer turn-based games over LXMF (`lrgp.v1`) | `1.87+` | Canonical facade `lrgp::protocol`; router/games provisional | MIT |
| [`lxmface`](lxmface.md) | Deterministic SVG identicons from LXMF hashes (Rust & JS) | `1.85+` | Stable | MIT |
| `rsReticulumLite` / `rsLXMFLite` | `no_std`, zero-allocation MCU ports (`rns-lite-core`, `lxmf-lite-core`) | `1.87+` | Embedded / handheld protocol core | Reticulum License |
| `ratspeak-handheld` | Unified ESP32-S3 handheld firmware + Rust→C staticlib FFI | Pinned Xtensa / ESP32 | Beta | Reticulum License (+ LXST / GPLv3) |
| `Ratspeak` | Desktop & mobile Tauri 2 app (`ratspeak-core`, `ratspeak-db`, `ratspeak-runtime`, `ratspeak-tauri`) | `1.90+` | Alpha app; internal IPC (not a public SDK) | Reticulum License (+ LXST) |

## Depending on Ratspeak crates & reading rustdoc

Most protocol crates are consumed from tagged Git releases (or sibling workspace paths) rather than crates.io. Pin a release tag in `Cargo.toml` so your build is reproducible:

```toml
[dependencies]
rns-runtime = { git = "https://github.com/ratspeak/rsReticulum.git", tag = "v1.5.0" }
lxmf-core   = { git = "https://github.com/ratspeak/rsLXMF.git", tag = "v1.5.0" }
lrgp        = { git = "https://github.com/ratspeak/lrgp-rs.git", tag = "v0.4.1" }
```

Generate complete local API documentation for any checked-out repository with `cargo doc`:

```bash
cd rsReticulum && cargo doc --workspace --no-deps --open
```

## Where to go next

- Start coding in Rust: [Reticulum in Rust](quickstart-reticulum-rust.md), [LXMF in Rust](quickstart-lxmf-rust.md), or [Building games with LRGP](building-lrgp-games.md).
- Embedded & MCU work: [Embedded Lite & Handheld FFI](embedded-lite-and-handheld.md).
- App development: [App architecture & contributing](app-architecture-and-contributing.md), [Building from source](../reference/building-from-source.md), and [Tauri IPC reference](../reference/tauri-ipc-reference.md).
- Component references: [rsReticulum](rsreticulum.md), [rsLXMF](rslxmf.md), [LRGP](lrgp.md), [Git over Reticulum](rngit.md), [LXMFace](lxmface.md), [Ratkey](ratkey.md), and [rsLXST](rslxst.md).
