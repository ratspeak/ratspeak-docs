---
sidebar_label: App architecture & PRs
description: Two-app workspace layout for ratspeak-core and Ratspeak, 14-crate core host architecture, IPC boundary, SQLite contract, feature gates, and PR workflow.
---

# App architecture and contributing

Ratspeak runs as two paired applications over local IPC, built from six sibling repositories (the two app repos plus four protocol repos). **`ratspeak-core` (1.0.0)** provides the network host (`ratspeakd`), the `ratspeakctl` CLI, the IPC/API crates, and the Ratspeak Core app. **`Ratspeak` (2.0.0)** provides the messenger app, depending on `../ratspeak-core/crates/...` and connecting to the running host.

Both app repositories target Rust MSRV **1.90.0** (release toolchain **1.96.0**), use Tauri 2 for desktop and mobile shells, and ship vanilla HTML/CSS/JS frontends (`dashboard/`) with no bundler or `npm install`.

## 1. System topology

```mermaid
flowchart TB
    classDef rsAccent stroke-width:1.5px
    classDef rsMuted stroke-width:1.25px

    CoreUI["<b>Ratspeak Core UI</b><br/>ratspeak-core/dashboard/"]:::rsAccent
    MsgUI["<b>Ratspeak UI</b><br/>Ratspeak/dashboard/"]:::rsAccent
    Shell["<b>ratspeak-shell (Tauri 2)</b><br/>host_call · event relay · HostLink"]
    CLI["<b>ratspeakctl</b><br/>CLI client"]
    Host["<b>ratspeak-host (ratspeakd)</b><br/>Command registry · event bus · IPC server"]
    RT["<b>ratspeak-runtime</b><br/>AppState · async RNS / LXMF / LRGP / LXST loops"]
    DB["<b>ratspeak-db</b><br/>SQLite WAL · r2d2 pool · schema 100"]
    Common["<b>ratspeak-common</b><br/>Domain types · Emitter · errors"]:::rsMuted
    Proto["<b>Protocol Crates</b><br/>rsReticulum · rsLXMF · rsLXST · lrgp-rs"]:::rsMuted

    CoreUI <--> Shell
    MsgUI <--> Shell
    Shell <-->|"ratspeak-ipc / 1.1"| Host
    CLI <-->|"ratspeak-ipc / 1.1"| Host
    Host --> RT
    RT --> DB --> Common
    RT --> Common
    RT --> Proto
```

## 2. `ratspeak-core` workspace (14 members)

The root workspace in `ratspeak-core/Cargo.toml` (edition 2024, `resolver = "3"`) contains 14 crates:

| Crate | Role | License |
|---|---|---|
| `ratspeak-common` | Domain types, `Emitter` trait, and errors. No IPC, SQLite, or Reticulum dependencies. | Reticulum License |
| `ratspeak-api` | Typed host/client contract: commands, arguments, replies, and events. Versioned `1.x` (currently `1.1`). | Reticulum License |
| `ratspeak-ipc` | Wire frames, handshake, version negotiation, event replay, and local socket transport. | Reticulum License |
| `ratspeak-ipc-client` | `HostClient` and auto-reconnecting `HostLink` for Rust clients. | Reticulum License |
| `ratspeak-host` | Command registry, event bus, and IPC server over the runtime (`ratspeakd` and `ratspeakctl` binaries). | Reticulum License |
| `ratspeak-host-android` | Host library loaded by Ratspeak Core's Android network service. | Reticulum License |
| `ratspeak-host-ios` | Static host library linked by Ratspeak Core's iOS packet tunnel. | Reticulum License |
| `ratspeak-host-macros` | Procedural macros for binding host command implementations to `ratspeak-api`. | Reticulum License |
| `ratspeak-runtime` | Wires `rsReticulum`, `rsLXMF`, `lrgp-rs`, and optional `rsLXST` (`lxst-voice`). Owns `AppState`, auto-announce (default 1 hour), and background poll loops. | Reticulum License |
| `ratspeak-db` | SQLite persistence (bundled `rusqlite` + `r2d2` pool), sequential schema migrations, and queries. | Reticulum License |
| `ratspeak-bridge` | Phone-access bridge core: addresses, wire formats, pairing, device page, and phone TCP stack. | **PolyForm Noncommercial License 1.0.0** |
| `ratspeak-bridge-runtime` | Phone-access bridge runtime over Reticulum. | **PolyForm Noncommercial License 1.0.0** |
| `ratspeak-diagnostics` | Diagnostics policy: log allow-list, bounded file writer, and opt-in setup. | Reticulum License |
| `rsnode-update` | rsNode firmware-transfer wire formats: Link command framing, `.rsota` manifests, and RSDP deltas. | Reticulum License |

:::warning[Non-commercial license boundaries]
`ratspeak-bridge` and `ratspeak-bridge-runtime` are licensed under **PolyForm Noncommercial License 1.0.0**. `rsLXST` (the `lxst-voice` feature) carries Mark Qvist's separate non-commercial LXST License scoped to Ratspeak. See [Licenses](../reference/licenses.md) for full details.
:::

### Excluded shells and companion directories

Two additional Cargo workspaces live inside `ratspeak-core`, each with its own `Cargo.lock`:

- **`crates/ratspeak-shell/`** (edition 2024): shared Tauri 2 app shell providing `HostLink`, `host_call` forwarding, event relay, and notifications for both apps.
- **`src-tauri/`** (edition 2021): Ratspeak Core's Tauri 2 binary shell, native window/tray integration, and host lifecycle commands.

Non-Cargo directories:

- **`dashboard/`**: vanilla HTML/CSS/JS frontend (no bundler or `npm install`). Modular CSS files concatenate into `dashboard/static/style.css` via `bash dashboard/build-css.sh`.
- **`android/`** and **`ios/`**: native mobile packaging and build scripts (`android/build-network-apk.sh`, `ios/build-device.sh`).

### `Ratspeak` repository (2.0.0)

`Ratspeak` is a Tauri 2 desktop and mobile messenger repository that depends on `../ratspeak-core/crates/...` and renders its own messenger `dashboard/` frontend. It runs no independent network stack on normal installs; instead, it connects to Ratspeak Core's host over IPC.

## 3. Startup sequence and IPC boundary

1. `ratspeakd` (one long-lived process per profile) acquires `.ratspeak-host.lock` and writes `.ratspeak-host.owner`.
2. `ratspeak-db` opens and migrates `ratspeak.db` in SQLite WAL mode.
3. `ratspeak-runtime` starts Reticulum, LXMF, optional `rsLXST`, and background poll/announce loops, while `ratspeak-host` listens on the local endpoint (Unix socket, Windows named pipe, Android Binder socket handoff, or iOS App Group endpoint).
4. Both **Ratspeak Core** (`network_app`) and **Ratspeak** (`messenger`) connect through `ratspeak-shell`'s `HostLink`. Their WebViews load `dashboard/index.html` over Tauri's asset protocol and forward host commands through `host_call` — there is no embedded localhost HTTP server for IPC.
5. `ratspeak-api` is versioned `1.x` (currently `1.1`). Changes within `1.x` are additive, and a host accepts clients on its own minor version and `N-1`. Mismatched clients receive a rejection stating which app to update.

See [Host IPC reference](../reference/tauri-ipc-reference.md) and the wire specification in [`docs/host-protocol.md`](https://github.com/ratspeak/ratspeak-core/blob/v1.0.0/docs/host-protocol.md).

## 4. SQLite lock and migration contract

Contributors changing storage or host lifecycle code must preserve three invariants:

- **Single-instance profile lock (`.ratspeak-host.lock`):** One host holds the lock per data root, paired with `.ratspeak-host.owner` (`{app, version, pid, phase}`). A second host refuses to open a locked profile so two writers never touch the same database.
- **WAL mode and `r2d2` pooling:** `ratspeak.db` runs in SQLite WAL mode (`ratspeak.db-wal` and `ratspeak.db-shm`). Keep blocking SQLite calls on dedicated worker threads rather than Tokio executor threads. Never delete `-wal` files from under a profile.
- **Sequential, one-way migrations (`SCHEMA_VERSION`):** `SCHEMA_VERSION` in `ratspeak-db/src/db.rs` is **`100`** in Ratspeak Core 1.0.0. Profiles below schema `100` (from Ratspeak 1.x) are adopted once: Ratspeak Core does it at first start, and a headless host does it with `ratspeakd --adopt`. Adoption verifies free space and writes a backup copy under `.ratspeak/backups/before-2/` (kept for seven days) before updating in one transaction. Opening a profile with a newer schema fails closed with `newer_schema` in `.ratspeak-host.failure`.

## 5. Cargo feature gates (`ratspeak-host`)

| Feature | Default | Purpose |
|---|---|---|
| `serial` | On (desktop) | USB/serial RNode, Serial, and KISS interfaces via `serialport`. Disabled on mobile. |
| `ble` | On (desktop, mobile) | Bluetooth LE RNode and Bluetooth Peer across `rns-interface`, `rns-runtime`, and `ratspeak-runtime`. |
| `seed` | On (desktop, mobile) | Pure-Rust BIP-39 12-word mnemonic identity derivation via `rns-ratkey`. |
| `hardware` | On (desktop) | Experimental YubiKey 5 PIV identities via `rns-ratkey/hardware` (implies `seed`). Disabled on mobile. |
| `lxst-voice` | On (desktop, mobile) | Experimental voice calls via `rsLXST` (**non-commercial LXST License**). |
| `web-gateway` | On (desktop) | Local web gateway dependencies in `ratspeak-host`. Disabled on mobile. |
| `rnode-tcp` | On (mobile only) | RNode-over-TCP for builds without `serial`; desktop builds get it through `serial`. Enabled by default in `ratspeak-host-android` and `ratspeak-host-ios`. |
| `mobile-throttle` | On (mobile only) | Slows background poll, tick, and scan loops while backgrounded on mobile. |
| `bridge-phone` | On (iOS only) | Userspace TCP stack and phone-bridge support in `ratspeak-host-ios`. |

## 6. Local development and test loop

Assemble the six-repository sibling layout from [Building from source](../reference/building-from-source.md). Always point development runs at a throwaway data directory using `--data-dir` or `RATSPEAK_DATA_DIR` so you do not alter your real profile.

```bash
export RATSPEAK_DATA_DIR=/tmp/ratspeak-dev

# 1. Build Ratspeak Core's host first
cd ratspeak-core
cargo build --release -p ratspeak-host --bin ratspeakd --bin ratspeakctl

# On Windows and Linux, also stage the debug sidecar before `cargo tauri dev`:
bash src-tauri/scripts/build-host-sidecar.sh --debug

# 2. Run Ratspeak Core (src-tauri/build.rs regenerates dashboard/static/style.css on each build)
(cd src-tauri && cargo tauri dev)

# 3. In another terminal, run Ratspeak against the same throwaway profile
cd ../Ratspeak/src-tauri
RATSPEAK_DATA_DIR=/tmp/ratspeak-dev cargo tauri dev

# 4. Run targeted or workspace tests
cd ../../ratspeak-core && cargo test -p ratspeak-db
cd ../ratspeak-core    && cargo test --workspace
cd ../rsReticulum      && cargo test --workspace
cd ../rsLXMF           && cargo test --workspace
```

## 7. Contributing and pull request checklist

1. **Open issues and PRs in the owning repository:** host, IPC, runtime, and Core app bugs go to `ratspeak/ratspeak-core`; messenger app bugs go to `ratspeak/Ratspeak`; protocol and daemon changes go to `ratspeak/rsReticulum`, `ratspeak/rsLXMF`, `ratspeak/rsLXST`, or `ratspeak/lrgp-rs`; handheld firmware goes to `ratspeak/ratspeak-handheld`; documentation goes to `ratspeak/ratspeak-docs`.
2. **Format, lint, and test:** Run `cargo fmt --check`, `cargo clippy`, and `cargo test --workspace` in every affected workspace, plus API baseline checks when changing public protocol or `ratspeak-api` surfaces.
3. **Land cross-repo changes bottom-up:** **`rsReticulum` → `rsLXMF` / `rsLXST` → `ratspeak-core` → `Ratspeak`** so each repository builds cleanly at every commit.
4. **Never commit secrets or runtime data:** Keep `.ratspeak/`, `.reticulum/`, `.db`, `.key`, recovery phrases, and personal data out of PRs and issue reports.
5. **Include evidence:** List affected repositories, exact commands run, screenshots for UI or docs changes, and board or radio details for hardware work.

## Next steps

- Follow exact reproducible builds in [Building from source](../reference/building-from-source.md).
- Inspect the IPC contract in [Host IPC reference](../reference/tauri-ipc-reference.md).
