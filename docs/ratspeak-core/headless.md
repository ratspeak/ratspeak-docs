---
sidebar_label: Headless host & CLI
description: Run ratspeakd without a window, control it with ratspeakctl, pair iPhone or iPad devices, adopt 1.x profiles, and use the API crates.
---

# Headless host and CLI

`ratspeakd` runs the Ratspeak Core host without a window, and `ratspeakctl` controls it from a terminal.

Run one `ratspeakd` process per profile. Apps and `ratspeakctl` communicate with it over local socket IPC (documented in `docs/host-protocol.md` in the [Ratspeak Core repository](https://github.com/ratspeak/ratspeak-core)).

## Download

Get the standalone `ratspeakd` and `ratspeakctl` archive from the [server downloads page](https://ratspeak.org/download.html#server) or [Ratspeak Core releases](https://github.com/ratspeak/ratspeak-core/releases).

| Platform | Release asset placeholder |
|---|---|
| Linux (x86_64) | `{CORE_SERVER_LINUX_X64}` |
| Linux (arm64) | `{CORE_SERVER_LINUX_ARM64}` |
| macOS (Apple Silicon) | `{CORE_SERVER_MACOS_ARM}` |
| macOS (Intel) | `{CORE_SERVER_MACOS_X64}` |
| Windows (x64) | `{CORE_SERVER_WINDOWS_X64}` |
| Checksums | `{CORE_CHECKSUMS_HEADLESS}` |

Check the release page for Linux arm64 (`ratspeakd-<TAG>-aarch64-unknown-linux-gnu.tar.gz`), as it is optional in some builds.

## Quick start

```bash
ratspeakd --data-dir ~/ratspeak-server &
ratspeakctl --data-dir ~/ratspeak-server api_setup_create '{"displayName":"My server"}'
ratspeakctl commands            # every command, from the host's contract
ratspeakctl help <command>      # its arguments and reply
ratspeakctl --data-dir ~/ratspeak-server events
ratspeakctl --data-dir ~/ratspeak-server stop
```

Without `--data-dir` (or the `RATSPEAK_DATA_DIR` environment variable), both `ratspeakd` and `ratspeakctl` use the same profile folder as Ratspeak Core on that computer (`org.ratspeak.desktop`). See [Where your data lives](../getting-started/install-and-platform-setup.md#where-your-data-lives).

- `events` prints each event as it happens (its name, a space, and its payload). A `resync` line means events were missed.
- `stop` asks `ratspeakd` to exit cleanly and waits until the process stops.

## Pairing an iPhone or iPad

Use `ratspeakctl pair` to share the computer's page and pair Ratspeak Core on an iPhone or iPad (the same flow as desktop **Hosting → Phone access**):

```bash
ratspeakctl pair [--minutes N] [--approve-automatically]
```

Pass `--data-dir PATH` before `pair` if you use a custom profile folder.

1. Scan the printed QR code in Ratspeak Core on your iPhone or iPad under **Network → Your devices → Computers → Add a device**.
2. Approve or refuse each requesting phone using the six-digit code shown in the terminal.
3. Optional flags:
   - `--minutes N` keeps the QR code open longer (default `5`, maximum `43200`).
   - `--approve-automatically` pairs every phone that scans the code without asking and returns immediately (for unattended hosts).

:::warning[Protect unattended pairing codes]
With `--approve-automatically`, every phone that scans the QR code before it expires is paired without confirmation. Keep the code private and use a short `--minutes` window.
:::

## Adopting a Ratspeak 1.x profile

Start `ratspeakd` with `--adopt` to convert an existing Ratspeak 1.x desktop profile:

```bash
ratspeakd --adopt
```

Adoption is **one-way and in place**. It keeps a 7-day copy at `<data root>/.ratspeak/backups/before-2/`. Make your own backup first if you need to retain a copy longer. See [Upgrading from Ratspeak 1.x](../getting-started/upgrading-from-ratspeak-1x.md).

## API crates

Rust applications connect to `ratspeakd` using three crates in the [Ratspeak Core repository](https://github.com/ratspeak/ratspeak-core):

| Crate | Purpose |
|---|---|
| `ratspeak-api` | Typed contract listing every command (arguments and reply) and every event (payload). |
| `ratspeak-ipc` | Framing, handshake, and local socket transport. |
| `ratspeak-ipc-client` | `HostClient` and `HostLink` (which reconnects automatically). |

The API version is `1.1`. A host accepts clients built against its own minor version and `N-1`. See [Tauri IPC reference](../reference/tauri-ipc-reference.md) for the app IPC reference.

## When to use `ratspeakd` vs. `rnsd-rs` and `lxmd-rs`

- Use **`ratspeakd`** when you want a full headless Ratspeak Core profile with identities, a message database, `ratspeakctl` control, iPhone or iPad pairing, or local Ratspeak clients.
- Use **`rnsd-rs` and `lxmd-rs`** when you only need a lightweight Reticulum relay or a standalone Offline Inbox (also called a propagation node) without a Ratspeak profile.

See [Deployment overview](../deployment/overview.md) to compare server topologies.

## Next steps

- Learn how hosting works on desktop in [Hosting](./hosting.md).
- Pair a mobile device using [iPhone and iPad](./iphone-and-ipad.md#your-devices).
- Build from source using [Building from source](../reference/building-from-source.md).
