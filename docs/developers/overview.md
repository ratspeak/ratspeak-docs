---
sidebar_label: Overview & crate map
description: Map of Ratspeak Rust workspaces, api/stability.json crate tiers, Cargo.toml dependency setup, rustdoc generation, and licensing boundaries.
---

# Developers overview and crate map

The Ratspeak ecosystem is organized as independent Rust workspaces (edition 2024; protocol workspaces use `resolver = "2"`, `ratspeak-core` uses `resolver = "3"`, and `src-tauri/` shells use edition 2021 for Tauri 2). Every protocol crate is engineered and CI-tested for byte-exact wire interoperability with Python Reticulum and LXMF.

## Repository overview

| Repository | Role | MSRV | Recommended entry point | License |
|---|---|---:|---|---|
| [`rsReticulum`](rsreticulum.md) | Core Reticulum stack, interfaces, and standalone CLI tools (`rns-*`) | `1.89+` | `rns_runtime::prelude` | Reticulum License |
| [`rsLXMF`](rslxmf.md) | LXMF messaging, propagation, stamps, and `lxmd-rs` (`lxmf-*`) | `1.89+` | `lxmf_core::message_api` | Reticulum License |
| [`rsLXST`](rslxst.md) | Voice/media transport over Reticulum Links (`lxst-*`) | `1.89+` (`1.87+` embedded) | Experimental (`lxst-telephony`) | LXST License *(non-commercial)* |
| [`lrgp-rs`](lrgp.md) / `lrgp-py` | Peer-to-peer turn-based games over LXMF (`lrgp.v1`) | `1.89+` / Python `3.8+` | `lrgp::protocol` / `lrgp.app_base` | MIT |
| [`lxmface`](lxmface.md) | Deterministic SVG identicons from LXMF hashes (Rust & JS) | `1.85+` | Crate root | MIT |
| `rsReticulumLite` / `rsLXMFLite` | `no_std`, zero-allocation MCU protocol ports (`rns-lite-core`, `lxmf-lite-core`) | `1.87+` | `MicroNode` / `SmallNode` / `LiteNode` | Reticulum License |
| `ratspeak-handheld` | Unified ESP32-S3 firmware + Rust→C staticlib FFI (`libratspeak_protocol.a`) | Pinned Xtensa / ESP32 | `protocol/include/ratspeak_protocol.h` | Reticulum License (+ LXST / GPLv3) |
| [`ratspeak-core`](https://github.com/ratspeak/ratspeak-core) (`1.0.0`) | Network host (`ratspeakd`), CLI (`ratspeakctl`), API/IPC crates, and desktop/mobile Core app (14 workspace members plus `ratspeak-shell` and `src-tauri`) | `1.90+` (release `1.96.0`) | `ratspeak-api`, `ratspeak-ipc-client`, or `ratspeakctl` | Reticulum License (+ LXST; PolyForm Noncommercial 1.0.0 for bridge crates) |
| [`Ratspeak`](https://github.com/ratspeak/Ratspeak) (`2.0.0`) | Desktop & mobile Tauri 2 messenger app (client of `ratspeak-core`) | `1.90+` (release `1.96.0`) | Connects to `ratspeak-core` over host IPC | Reticulum License (see [Licenses](../reference/licenses.md)) |

## Crate stability tiers (`api/stability.json`)

Each host Rust repository tracks its public API snapshots and per-crate stability tier in `api/stability.json` (verified in CI with `cargo-public-api` and `api/fixtures/`):

| Tier | Crates | Integration guidance |
|---|---|---|
| **`candidate-stable`** | `rns-identity`, `rns-link`, `rns-protocol`, `rns-interface`, `lxmf-core` | Reviewed API surface; breaking changes require a migration guide (for example `api/migrations/1.6.md`) and a minor release bump. For `lxmf-core`, start at `lxmf_core::message_api`; router/delivery orchestration remains provisional. |
| **`provisional`** | `rns-crypto`, `rns-wire`, `rns-transport`, `rns-runtime`, `lrgp`, `ratspeak-api`, `rsnode-update` | Prefer the canonical facade (`rns_runtime::prelude`, `lrgp::protocol`). Low-level actor, RPC, mailbox, router, and store modules remain module-qualified and may evolve across minor releases. `ratspeak-api` is versioned `1.x` (currently `1.1`, additive within `1.x`). |
| **`experimental`** | `rns-ratkey`, `lxst-core`, `lxst-rns`, `lxst-telephony`, `lxst-embedded`, `lxst-codec2` | Active development; pin exact Git tags or commits. |
| **`tool-internal`** | `rns-tools`, `rns-git`, `lxmf-tools` | Library targets exist to support the CLI binaries (`rnsd-rs`, `lxmd-rs`, `rngit-rs`), not external library consumers. |
| **`application-internal`** | `ratspeak-common`, `ratspeak-db`, `ratspeak-runtime`, `ratspeak-diagnostics`, `ratspeak-host`, `ratspeak-ipc`, `ratspeak-ipc-client`, `ratspeak-bridge`, `ratspeak-bridge-runtime`, `ratspeak-shell`, `ratspeak-core` | Internal to Ratspeak Core and Ratspeak; use protocol crates or the versioned host IPC contract for integrations. |

## Depending on Ratspeak crates

Protocol crates are distributed from Git rather than crates.io. Choose either **tagged Git dependencies** (for standalone external projects) or **sibling path dependencies** (when hacking across multiple repos locally).

### Option A: Pin release tags in `Cargo.toml`

Pin a matching minor line so `rsReticulum` and `rsLXMF` share the same wire/storage contract (check each repo's [releases](https://github.com/ratspeak) for the latest patch tag, e.g. `v1.6.0`):

```toml
[dependencies]
rns-runtime = { git = "https://github.com/ratspeak/rsReticulum.git", tag = "v1.6.0" }
lxmf-core   = { git = "https://github.com/ratspeak/rsLXMF.git", tag = "v1.6.0" }
lrgp        = { git = "https://github.com/ratspeak/lrgp-rs.git", tag = "v0.4.3" }
```

### Option B: Local sibling path dependencies

The workspaces use relative sibling paths (`../rsReticulum/crates/...`) when checked out side-by-side:

```toml
[dependencies]
rns-runtime = { path = "../rsReticulum/crates/rns-runtime" }
lxmf-core   = { path = "../rsLXMF/crates/lxmf-core" }
lrgp        = { path = "../lrgp-rs" }
```

When rebuilding `ratspeak-core` (`1.0.0`) or `Ratspeak` (`2.0.0`), assemble the six-repository sibling layout using the offline source archives or `release/dependency-set.json` as shown in [Building from source](../reference/building-from-source.md).

## Generating local rustdoc & running API checks

Every repository builds full offline API documentation directly from source:

```bash
# Host protocol crates (Rust 1.89+)
cd rsReticulum && cargo doc --workspace --no-deps --open
cd rsLXMF      && cargo doc --workspace --no-deps --open
cd lrgp-rs     && cargo doc --no-deps --open

# Embedded no_std crates (Rust 1.87+)
cd rsReticulumLite && cargo +1.87.0 doc --workspace --no-deps --locked --open
```

When changing public items in `rsReticulum` or `rsLXMF`, run the repository's API baseline and consumer fixture checks before opening a PR:

```bash
python3 tools/check-api-baseline.py
python3 tools/check-api-manifest.py
python3 tools/check-api-compatibility.py
cargo check --manifest-path api/fixtures/Cargo.toml --locked
```

## Licensing boundaries at a glance

:::warning[Check license compatibility before embedding `rsLXST`]
`rsLXST` is licensed under Mark Qvist's separate **non-commercial LXST License**, scoped specifically to Ratspeak. Do **not** embed `rsLXST` in third-party or commercial projects without separate permission.
:::

| Component group | License | Key terms |
|---|---|---|
| `rsReticulum`, `rsLXMF`, `rsReticulumLite`, `rsLXMFLite`, `ratspeak-core` (excluding `lxst-voice` and bridge crates), `Ratspeak`, `ratspeak-handheld` core | **Reticulum License** | Permissive use, modification, distribution, and commercial sale — with three conditions: no harm-built systems, no AI/LLM training, and retain notices. |
| `lrgp-rs`, `lrgp-py`, `lxmface` | **MIT** | Standard permissive MIT license (does not alter the license of host apps that embed them). |
| `ratspeak-bridge`, `ratspeak-bridge-runtime` | **PolyForm Noncommercial License 1.0.0** | Non-commercial license covering the phone-access bridge in `ratspeak-core`. |
| `rsLXST` (`lxst-*`) | **LXST License** | Non-commercial, Ratspeak-specific voice/media component; omit `lxst-voice` when building `ratspeak-host` with `--no-default-features` plus the remaining features you need. |

See [Licenses](../reference/licenses.md) for full license texts and third-party notices.

## Where to go next

- Start coding in Rust: [Reticulum in Rust](quickstart-reticulum-rust.md), [LXMF in Rust](quickstart-lxmf-rust.md), or [Building games with LRGP](building-lrgp-games.md).
- Embedded & MCU work: [Embedded Lite & Handheld FFI](embedded-lite-and-handheld.md).
- App development: [App architecture & contributing](app-architecture-and-contributing.md), [Building from source](../reference/building-from-source.md), and [Host IPC reference](../reference/tauri-ipc-reference.md).
- Component references: [rsReticulum](rsreticulum.md), [rsLXMF](rslxmf.md), [LRGP](lrgp.md), [Git over Reticulum](rngit.md), [LXMFace](lxmface.md), [Ratkey](ratkey.md), and [rsLXST](rslxst.md).
