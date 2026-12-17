---
sidebar_position: 2
sidebar_label: Host IPC reference
description: Host IPC contract for Ratspeak Core (ratspeak-api 1.1, ratspeak-ipc, ratspeak-ipc-client), ratspeakctl, and the Tauri host_call bridge.
---

# Host IPC reference

This is a contributor reference for the local IPC contract between **Ratspeak Core's host** (`ratspeakd`, version `1.0.0`) and its clients: the **Ratspeak Core** app, **Ratspeak** (`2.0.0`), and **`ratspeakctl`**. It is a local per-profile socket protocol, not a remote API or a localhost HTTP server.

Authoritative sources:

- [Host protocol specification (`docs/host-protocol.md`)](https://github.com/ratspeak/ratspeak-core/blob/v1.0.0/docs/host-protocol.md) — wire framing, handshake, endpoints, client kinds, and lifecycle rules.
- [`crates/ratspeak-api`](https://github.com/ratspeak/ratspeak-core/tree/main/crates/ratspeak-api) and `api/wire-contract.json` in `ratspeak-core` — Rust types and JSON Schema for every command's arguments, reply, and event payload.
- `ratspeakctl` — live contract inspection directly from the host (`ratspeakctl commands`, `ratspeakctl help <command>`, `ratspeakctl events`).

Do not copy command names from memory or older docs; inspect the live contract via `ratspeakctl commands`, `crates/ratspeak-api`, or `api/wire-contract.json`.

## API and IPC crates

Three crates in `ratspeak-core` implement the contract and transport. Rust clients should use them instead of encoding frames manually:

| Crate | Role |
|---|---|
| `ratspeak-api` | Typed contract: every command (wire name, camelCase arguments, reply) and every event payload. |
| `ratspeak-ipc` | Wire frames, handshake, version negotiation, event replay, and local socket transport. |
| `ratspeak-ipc-client` | `HostClient` (connect, call, subscribe) and auto-reconnecting, auto-resubscribing `HostLink`. |

## Versioning (`1.x`, currently `1.1`)

- Changes within API `1.x` are additive.
- A host accepts clients built against its own minor version and the previous minor version (`N-1`), so Ratspeak Core and Ratspeak can update in either order.
- A breaking change increments the major version.
- When a host and client do not share a compatible version, the host rejects the handshake with `version_mismatch` and an `update` field (`app`, `network`, or `both`) indicating which side to update.

## Endpoints and client kinds

One host serves one endpoint per data root (`RATSPEAK_DATA_DIR`, or Ratspeak's default platform data directory):

- **macOS and Linux (Unix):** `<data root>/.ratspeak-host.sock` (mode `0600`), or `$XDG_RUNTIME_DIR/ratspeak-host-<hash>.sock` (or the temporary directory) when the path is too long. Both ends reject peers running as a different user.
- **Windows:** named pipe `\\.\pipe\ratspeak-host-<user SID>-<hash>`, restricted to the current user.
- **Android:** Ratspeak Core's service passes one end of a socket pair over Binder (`IRatspeakHost.openConnection`). Trust relies on both APKs (`org.ratspeak.core` and `org.ratspeak.android`) sharing the same signing key.
- **iPhone and iPad:** local endpoint inside the shared App Group hosted by Ratspeak Core's packet tunnel. `network_app` and `cli` clients present a per-run 32-byte token (64 hex characters).

The handshake declares a `client` kind:

- `network_app` — Ratspeak Core.
- `messenger` — Ratspeak. Allowed to call only `ratspeak_api::MESSENGER_COMMANDS`; any other command returns `forbidden`.
- `cli` — `ratspeakctl`.

Replies carrying secrets (such as a recovery phrase or private key) are returned only to `network_app` and `cli`; other clients receive `forbidden`. `browser` and `third_party` client kinds are refused until scoped access exists.

## Wire format, calls, and events

Every frame starts with a 4-byte big-endian body length (maximum 4 MiB), followed by a 1-byte kind and its payload:

| Kind | Payload |
|---|---|
| `1` | One JSON message (`hello`, `welcome`, `rejected`, `call`, `reply`, `subscribe`, `event`, `resync`, `set_visibility`, or `shutdown`). |
| `2` | Binary reply: big-endian `u64` call ID followed by raw bytes. |
| `3` | Stream frame (protocol `1.1`, either direction): big-endian `u32` stream ID followed by raw bytes (used for audio-device streaming on Android). |

Key message rules (see [`docs/host-protocol.md`](https://github.com/ratspeak/ratspeak-core/blob/v1.0.0/docs/host-protocol.md) for full JSON shapes):

- **Handshake:** The client sends `hello` with its supported `protocol` version, `app_version`, `client` kind, and `api` range (`min` and `max`). The host replies with `welcome` (including `epoch`, `igen`, `rgen`, `host_version`, and active/locked `identity`) or `rejected`.
- **Calls:** Each call supplies a client-chosen `id`, the command `name`, `payload` (camelCase keys matching the contract), and the latest `igen` (identity session generation). Replies may arrive out of order. A call carrying an old `igen` returns `conflict` and changes nothing.
- **Events:** Send `subscribe` (optionally with `after` specifying `epoch`, `igen`, and `seq`) to stream `event` messages. If replay cannot cover the gap, the host emits `resync` with a reason (`epoch_changed`, `identity_changed`, or `gap`); reload your view state while continuing to read live events. Certain events (including `attention`, `app_route`, `path_index_delta`, and Activity events) carry `seq` `0` and are never replayed.

## Tauri shell bridge (`ratspeak-shell`)

Both desktop and mobile apps embed `crates/ratspeak-shell`, which maintains a `HostLink` to the host and exposes a thin bridge to the WebView over Tauri's `invoke` and `listen` APIs.

- **Forwarding host commands (`host_call`):** All host commands go through a single Tauri command named `host_call`, taking `{ name, args }`. JSON replies return JSON; binary replies return raw bytes.

  ```js
  const { invoke } = window.__TAURI__.core;

  try {
    // Use any command name and camelCase args listed by `ratspeakctl commands` / `help`.
    const reply = await invoke("host_call", {
      name: "api_version",
      args: {},
    });
    console.log(reply);
  } catch (err) {
    // Errors preserve machine-readable `code` and human-readable `message`.
    // Version mismatches also include `update` ("app", "network", or "both").
    console.error(err);
  }
  ```

- **Shell-local commands:** A small set of commands stay inside the Tauri shell instead of hitting the host — for example `app_info` (this app's own name and version), `host_state` (current `HostLink` state), `host_reconnect` (where registered), plus platform helpers such as native window controls and secret clipboard handling.
- **Events in the WebView:** `ratspeak-shell` emits `host_state` (link state changes), `host_resync` (reload state from the host), and `window_shown` (`{ "shown": bool }`), and forwards host events under their contract event names:

  ```js
  const { listen } = window.__TAURI__.event;

  const unlisten = await listen("host_resync", () => {
    // Reload initial snapshots from the host.
  });
  ```

## Inspecting commands with `ratspeakctl`

`ratspeakctl` is built alongside `ratspeakd` (see [Building from source](building-from-source.md)):

```bash
# List every command from the host's contract
ratspeakctl commands

# Print a command's arguments and reply shape
ratspeakctl help <command>

# Call a command with JSON arguments
ratspeakctl --data-dir /path/to/profile <command> '{}'

# Stream events (one line per event: `<name> <payload>`)
ratspeakctl --data-dir /path/to/profile events

# Stop the host cleanly and wait for its profile lock to clear
ratspeakctl --data-dir /path/to/profile stop
```

In `crates/ratspeak-api/src/`, commands and types are grouped into domain modules: `activity`, `attention`, `bridge`, `browser`, `channel_hub`, `channels`, `contacts`, `events`, `games`, `identity`, `interfaces`, `messaging`, `network`, `rsnode`, `settings`, `system`, and `voice`.

## Protocol error codes

Errors carry a machine-readable `code` and a human-readable `message`. Always match on `code`, never on `message`.

| Code | Meaning |
|---|---|
| `version_mismatch` | Protocol or API versions are incompatible; check `update` (`app`, `network`, or `both`). |
| `unknown_command` | The host does not recognize this command name (for example, an older host). |
| `conflict` | The identity session ended or is switching; reload state and retry with the new `igen`. |
| `not_ready` | The host is still starting. |
| `locked` | The active identity is locked behind its PIN or hardware key. |
| `core_off` | Ratspeak Core is off and the requested action requires the full host (API `1.1`). |
| `bad_request` | Invalid arguments or preconditions. |
| `unauthorized` | Missing or wrong PIN. From three tries left on a software identity vault, the error includes `tries_left`; ten consecutive wrong PINs across restarts erase the identity and return `identity_erased`. |
| `forbidden` | This client kind is not permitted to run the command or receive the secret. |
| `not_found` | Referenced entity does not exist. |
| `internal_error` | Unexpected host failure. |

Individual commands may return additional domain-specific codes, such as `database_unavailable` or `service_unavailable`.

## Notes for integrators

- **Subscribe, then load snapshots.** Subscribe to events before loading initial views so you do not miss updates, and reload cleanly on `resync` / `host_resync`.
- **Track `igen`.** Pass the newest `igen` on every call and discard stale async responses after an identity switch.
- **Report visibility.** Sending `set_visibility` controls host polling cadence (15 seconds with no visible window; 2.5 seconds when a client window is visible) and gates periodic events such as `stats_update` and `path_index_delta`.
- **Profile state files.** Alongside `.ratspeak-host.lock` and `.ratspeak-host.owner`, the host may write `.ratspeak-host.off` (when stopped intentionally) and `.ratspeak-host.failure` (`newer_schema`, `legacy_profile`, `no_space`, or `adoption_failed`).
- **Audio streaming and offline host.** See [`docs/host-protocol.md`](https://github.com/ratspeak/ratspeak-core/blob/v1.0.0/docs/host-protocol.md) for the Android `audio_*` stream protocol (48 kHz mono 16-bit PCM, 20 ms frames) and the read/queue-only offline host mode (`ratspeakd --offline`) used while Ratspeak Core is off.
