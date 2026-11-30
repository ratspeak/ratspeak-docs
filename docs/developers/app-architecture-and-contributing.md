---
sidebar_label: App architecture & PRs
description: Crate architecture, vanilla JS frontend, SQLite storage, and contributor testing/PR workflow for the Ratspeak app.
---

# Ratspeak app architecture and contributing

The `Ratspeak` desktop and mobile application is a layered Rust workspace (edition 2024, MSRV **1.90+**) paired with a Tauri 2 shell (`src-tauri/`, edition 2021) and a zero-framework vanilla HTML/CSS/JS frontend (`dashboard/`).

## Crate layering

```mermaid
flowchart TB
    UI["dashboard/ (Vanilla HTML / Modular CSS / JS)<br/>Served via Tauri asset protocol · Zero embedded HTTP server"]
    Shell["src-tauri + ratspeak-tauri<br/>#[tauri::command] IPC bridge · TauriEmitter"]
    RT["ratspeak-runtime<br/>AppState · RNS / LXMF / LRGP / rsLXST async loops · Zero Tauri deps"]
    DB["ratspeak-db<br/>SQLite WAL · r2d2 pool · Schema migrations"]
    Core["ratspeak-core<br/>Domain types · Emitter trait · AppError · Zero IPC/DB/RNS deps"]
    Proto["Sibling Protocol Workspaces<br/>rsReticulum · rsLXMF · rsLXST (lxst-voice) · lrgp-rs"]

    UI <-->|invoke / listen| Shell --> RT
    RT --> DB --> Core
    RT --> Core
    RT --> Proto
    Shell --> Core
```

- **`ratspeak-core`:** Pure domain types, `Emitter` trait, and `AppError` — no Tauri, SQLite, or Reticulum dependencies.
- **`ratspeak-db`:** SQLite WAL-mode persistence, `r2d2` pooling, and sequential migrations (`ratspeak-db/src/db.rs`).
- **`ratspeak-runtime`:** Wires `rsReticulum`, `rsLXMF`, `lrgp-rs`, and optional `rsLXST` (`lxst-voice`), owns async poll/announce loops and `.ratspeak-host.lock` profile locking.
- **`ratspeak-tauri` + `src-tauri/`:** Exposes `#[tauri::command]` handlers and bridges `Emitter` events to the WebView (see [Tauri IPC reference](../reference/tauri-ipc-reference.md)).
- **`rsnode-update`:** Firmware update helper crate.
- **`dashboard/`:** Vanilla JS modules loaded in dependency order from `dashboard/index.html` plus 18 modular CSS files compiled into `dashboard/static/style.css` via `./dashboard/build-css.sh`.

## Local development loop

Set up the five-repository sibling layout from [Building from source](../reference/building-from-source.md), then run inside the relevant repo:

```bash
# Rebuild bundled dashboard CSS after editing dashboard/static/css/*.css
cd Ratspeak && ./dashboard/build-css.sh

# Run desktop app in hot-reload dev mode
cd Ratspeak/src-tauri && cargo tauri dev

# Run workspace unit tests
cd rsReticulum && cargo test --workspace
cd rsLXMF      && cargo test --workspace
cd Ratspeak    && cargo test --workspace
```

## Cargo feature gates to know

- `serial` *(default on desktop)*: USB/serial RNode, Serial, and KISS interfaces.
- `ble`: Bluetooth LE RNode and Bluetooth Peer mesh.
- `seed` *(default on)*: BIP-39 12-word recovery phrase derivation (`rns-ratkey`).
- `hardware` *(desktop)*: Experimental YubiKey 5 PIV support via `rns-ratkey/hardware`.
- `lxst-voice` *(default on in `src-tauri`)*: Experimental voice calls via `rsLXST` (carries the non-commercial LXST license; build with `--no-default-features` to omit).
- `mobile-throttle` / `rnode-tcp`: Mobile background loop throttling and RNode-over-TCP.

## Contributing & pull requests

1. **File issues in the owning repository:** App UI/runtime bugs go to `ratspeak/Ratspeak`; protocol/daemon bugs to `ratspeak/rsReticulum` or `ratspeak/rsLXMF`; handheld firmware to `ratspeak/ratspeak-handheld`; documentation fixes to `ratspeak/ratspeak-docs`.
2. **Format and test before opening a PR:** Run `cargo fmt --check`, `cargo clippy`, and `cargo test --workspace` in each affected repo.
3. **Commit bottom-up for multi-repo changes:** Land changes in `rsReticulum` → `rsLXMF` → `Ratspeak` so every repository builds independently at every commit.
4. **Never commit secrets or runtime data:** Keep `.ratspeak/`, `.reticulum/`, `.db`, `.key`, and personal credentials out of PRs and issue reports.

## Next steps

- Follow exact release-reproducible builds in [Building from source](../reference/building-from-source.md).
- Inspect frontend↔backend command domains in [Tauri IPC reference](../reference/tauri-ipc-reference.md).
