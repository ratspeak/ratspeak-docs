---
sidebar_label: LXMF in Rust
description: Construct, sign, embed MessagePack fields, unpack, and verify LXMF messages in Rust using lxmf_core::message_api, plus provisional router caveats.
---

# Send and inspect LXMF messages in Rust

For LXMF message construction, signing, serialization, unpacking, and signature verification, start with **`lxmf_core::message_api`** (MSRV **Rust 1.89+**).

:::note[Facade scope & provisional boundary]
`lxmf-core` is `candidate-stable`, with **`lxmf_core::message_api`** as the canonical application codec boundary. Higher-level router ownership (`lxmf_core::router::LxmRouter`), delivery orchestration (`lxmf_core::link_delivery::LinkDeliveryManager`), propagation clients/nodes, handlers, and persistence internals remain **provisional** and module-qualified — pin exact release tags and read `api/migrations/1.6.md` when depending on them.
:::

## 1. Add dependencies to `Cargo.toml`

`rsLXMF` builds against the `rsReticulum` folder beside it, so clone both next to your project:

```bash
git clone --branch v1.6.2 https://github.com/ratspeak/rsReticulum.git
git clone --branch v1.6.2 https://github.com/ratspeak/rsLXMF.git
```

```toml
[dependencies]
lxmf-core  = { path = "../rsLXMF/crates/lxmf-core" }
rns-crypto = { path = "../rsReticulum/crates/rns-crypto" }
```

## 2. Construct, sign, unpack, and verify a message

Adapted directly from the CI-compiled `rsLXMF/crates/lxmf-core/examples/message.rs`:

```rust
use lxmf_core::message_api::{DeliveryMethod, LxMessage, LxMessageDraft, MessageState};
use rns_crypto::ed25519::Ed25519PrivateKey;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let signing_key = Ed25519PrivateKey::generate();

    // Placeholder hashes for local packing; real senders MUST derive
    // source_hash from their lxmf.delivery Destination bound to signing_key.
    let mut draft = LxMessageDraft::new(
        [0x11; 16], // destination_hash (recipient lxmf.delivery)
        [0x22; 16], // source_hash (sender lxmf.delivery)
        "Hello",
        "LXMF from Rust",
        DeliveryMethod::Direct,
    )?;

    // Attach a raw binary application field
    draft.set_field(0x105_u64, vec![1, 2, 3])?;

    // Sign and freeze into an immutable LxMessage (None = no PoW stamp)
    let message = draft.sign(&signing_key)?.finalize(None)?;

    // Unpack wire bytes on the receiver side
    let unpacked = LxMessage::unpack(message.wire_bytes())?;
    assert_eq!(unpacked.title_text(), "Hello");
    assert_eq!(unpacked.state, MessageState::Generating);
    assert_eq!(unpacked.wire_bytes(), message.wire_bytes());

    // Cryptographically verify the Ed25519 signature against the sender's public key
    assert!(unpacked.verify_signature(&signing_key.public_key()));
    Ok(())
}
```

Run the upstream example and generate local rustdoc from a checked-out `rsLXMF` workspace:

```bash
cargo run -p lxmf-core --example message
cargo doc --workspace --no-deps --open
```

## 3. Binary vs. native MessagePack fields (`set_field` vs. `set_msgpack_field`)

LXMF fields carry typed MessagePack values. Choosing the wrong setter silently breaks wire interoperability with Python LXMF clients:

- **`draft.set_field(id, bytes)`** wraps `bytes` as a `FieldValue::Binary` (MessagePack `bin`) — use this for opaque binary blobs.
- **`draft.set_msgpack_field(id, encoded_bytes)`** validates and stores `encoded_bytes` as canonical native MessagePack (`FieldValue::MessagePack`) — **required** for structured protocol fields such as `FIELD_TICKET`, `FIELD_REACTION`, `FIELD_RESULTS`, and [LRGP](building-lrgp-games.md) envelopes (`0xFB` string marker + `0xFD` map).

```rust
// Example: embedding a pre-encoded MessagePack value (e.g. a ticket or LRGP field)
let mut encoded = Vec::new();
rmpv::encode::write_value(&mut encoded, &rmpv::Value::String("lrgp.v1".into()))?;
draft.set_msgpack_field(0xFB_u8, encoded)?;
```

:::warning[Never pass pre-encoded MessagePack to `set_field`]
Calling `set_field(0xFB, encoded)` puts `bin("lrgp.v1")` on the wire instead of `str("lrgp.v1")`. Python LXMF and LRGP peers will ignore or reject the field.
:::

## 4. Delivery methods, size budgets & stamps

| `DeliveryMethod` | Wire transport | Practical limits & notes |
|---|---|---|
| `Opportunistic` | Single encrypted Reticulum packet (no Link) | Default content ceiling is **287 bytes** before title, fields, serialization, and stamp overhead; requires a known recipient identity/ratchet. |
| `Direct` | Encrypted Reticulum Link (auto-promotes to Resource if larger than Link MDU) | Reuses an open Link to the same destination; compresses only when the recipient announces compression support. |
| `Propagated` | Encrypted envelope deposited at an `lxmd` / `lxmd-rs` propagation node | Subject to the chosen propagation node's `propagation_message_max_accepted_size` and PoW stamp cost. |

### Stamps, tickets & untrusted metadata

- **Fractional stamp costs (`f64`):** Stamp costs and values are `f64`, as in LXMF `1.3.2` (for example the default propagation cost, `22.5`).
- **Stamp form:** `rsLXMF 1.6.0` makes message, propagation, and peering stamps over the material itself, as LXMF `1.3.2` does, and still accepts the expanded form. To show stamp work as it happens, subscribe with `lxmf_core::stamp_events::subscribe()`.
- **Signature ≠ valid stamp:** `LxMessage::unpack` and `verify_signature` do **not** enforce your application's stamp cost or replay policy. Validate stamps (or matching recipient-issued tickets) against your router policy before accepting inbound traffic.
- **Sanitize display names:** Announce display names are passed through verbatim from the wire. Always run untrusted names through `lxmf_core::presentation::sanitize_name` before displaying them in a UI.

## 5. Integrating with provisional router & delivery APIs

When embedding full sending/receiving loops (beyond pure message packing), `lxmf-core` exposes caller-driven state machines rather than a hidden background daemon:

- **Event-driven Direct delivery (`LinkDeliveryManager`):** Call `poll_ready` to wait for inbound delivery packets, local admission acknowledgements, and endpoint lifecycle events; drain bounded batches with `drain_events` and drive protocol deadlines with `tick`.
- **Exact admission receipts:** Wire `LinkDeliveryManager::set_link_endpoint_dispatch_handle` with the handle from the same `ReticulumHandle` runtime so local FIFO wait and measured-RTT proof wait stay distinct.
- **Inbound memory reservations:** Opt into `set_inbound_resource_completion_handler` (synchronous, non-blocking callback) to take ownership of completed inbound Resource payloads without cloning.
- **SQLite state store:** `rsLXMF` persists delivered message IDs, stamp costs, and tickets in `storage/lxmf/state.db` (matching Python LXMF 1.3.2).

## Next steps

- Build structured turn-based apps over LXMF fields in [Building games with LRGP](building-lrgp-games.md).
- For `no_std` microcontrollers, see [Embedded Lite & Handheld FFI](embedded-lite-and-handheld.md).
- Review daemon config and storage behavior in [rsLXMF reference](rslxmf.md).
