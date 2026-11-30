---
sidebar_label: Reticulum in Rust
description: Build a Reticulum application in Rust using the canonical rns_runtime::prelude facade and CI-verified examples.
---

# Build a Reticulum app in Rust

Start every Rust Reticulum application with **`rns_runtime::prelude`**. It re-exports the runtime handle along with core identity, destination, packet, Link, request, Channel, Resource, interface, and shutdown types without wrapping them in an opaque abstraction.

## 1. Add `rns-runtime` to `Cargo.toml`

Pin a tagged release of `rsReticulum` (MSRV **Rust 1.89+**):

```toml
[dependencies]
rns-runtime = { git = "https://github.com/ratspeak/rsReticulum.git", tag = "v1.5.0" }
tokio = { version = "1", features = ["full"] }
```

## 2. Start the runtime & create an identity

This starter matches `rsReticulum/api/README.md`:

```rust
use std::sync::Arc;
use std::sync::atomic::AtomicBool;

use rns_runtime::prelude::*;

#[tokio::main]
async fn main() -> Result<(), ReticulumError> {
    let runtime = init(
        None,
        None,
        ShutdownSignal::new(),
        Arc::new(AtomicBool::new(true)),
    )
    .await?;

    let identity = Identity::new();
    println!("Identity hash: {}", hex::encode(identity.hash()));

    // Register Destinations, announce, open Links, or subscribe to announces here.

    runtime.shutdown_and_wait().await;
    Ok(())
}
```

## 3. Core patterns in `rns_runtime::prelude`

- **Finite destination lookup:** Use `resolve_destination_on_transport` with a single deadline and validated identity recall (does not mutate announce handler tables).
- **Long-lived announce observation:** Call `ReticulumHandle::subscribe_announces`; the returned `AnnounceSubscription` owns its registration and cleans up on drop.
- **Explicit shared-instance ownership:** Use `reticulum::init_with_policy` with `shared_instance::InstancePolicy` (`Configured`, `Standalone`, `SharedOwner`, `SharedOwnerAt`, or `SharedClient(credentials)`) when your app must never silently fall back between owner and client modes.
- **Route recovery:** Use `ReticulumHandle::path_recovery_handle()` (`try_recover`, `try_recover_packet`) for atomic per-attempt route invalidation.

## 4. Explore the 13 CI-compiled examples

Every example in [`crates/rns-runtime/examples/`](https://github.com/ratspeak/rsReticulum/tree/v1.5.0/crates/rns-runtime/examples) is compiled in CI:

| Example | What it demonstrates |
|---|---|
| `minimal` / `announce` / `broadcast` | Runtime startup, Destinations, signed announces, plain broadcast |
| `echo` / `link` / `identify` | Ephemeral X25519 Link handshake and optional initiator identification |
| `request` | Request / Response RPC over an established Link |
| `channel` / `buffer` | Ordered reliable Channels and streaming byte Buffers |
| `resource` / `filetransfer` / `speedtest` | Large chunked Resource transfers and throughput benchmarking |
| `ratchets` | Forward-secret destination ratchets |

Run any example from a local `rsReticulum` checkout:

```bash
cargo run -p rns-runtime --example minimal
cargo doc --workspace --no-deps --open
```

## Next steps

- Send signed messages on top of Reticulum in [LXMF in Rust](quickstart-lxmf-rust.md).
- Read the [rsReticulum component guide](rsreticulum.md) and [Protocol architecture](../concepts/protocol-architecture.md).
