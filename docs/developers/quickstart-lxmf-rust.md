---
sidebar_label: LXMF in Rust
description: Construct, sign, pack, and unpack LXMF messages in Rust using the canonical lxmf_core::message_api facade.
---

# Send and inspect LXMF messages in Rust

For LXMF message construction, signing, serialization, and unpacking, start with **`lxmf_core::message_api`** (MSRV **Rust 1.89+**).

:::note[Facade scope]
`lxmf_core::message_api` is the canonical message codec boundary. Higher-level router, propagation, and delivery orchestration APIs in `lxmf-core` remain provisional and module-qualified — pin exact release tags when depending on them.
:::

## 1. Add dependencies to `Cargo.toml`

```toml
[dependencies]
lxmf-core  = { git = "https://github.com/ratspeak/rsLXMF.git", tag = "v1.5.0" }
rns-crypto = { git = "https://github.com/ratspeak/rsReticulum.git", tag = "v1.5.0" }
```

## 2. Construct, sign, and unpack a message

Directly from the CI-compiled `rsLXMF/crates/lxmf-core/examples/message.rs`:

```rust
use lxmf_core::message_api::{DeliveryMethod, LxMessage, LxMessageDraft, MessageState};
use rns_crypto::ed25519::Ed25519PrivateKey;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    // Placeholder hashes for local packing; real senders must bind
    // the signing identity to its lxmf.delivery destination hash.
    let mut draft = LxMessageDraft::new(
        [0x11; 16],
        [0x22; 16],
        "Hello",
        "LXMF from Rust",
        DeliveryMethod::Direct,
    )?;

    // Attach an application-specific field
    draft.set_field(0x105_u64, vec![1, 2, 3])?;

    let message = draft.sign(&Ed25519PrivateKey::generate())?.finalize(None)?;
    let unpacked = LxMessage::unpack(message.wire_bytes())?;

    assert_eq!(unpacked.title_text(), "Hello");
    assert_eq!(unpacked.state, MessageState::Generating);
    assert_eq!(unpacked.wire_bytes(), message.wire_bytes());
    Ok(())
}
```

Run it locally from a checked-out `rsLXMF` workspace:

```bash
cargo run -p lxmf-core --example message
cargo doc --workspace --no-deps --open
```

## 3. Important wire & embedding notes

- **`set_msgpack_field` vs. `set_field`:** When embedding already-structured MessagePack values (such as [LRGP](building-lrgp-games.md) envelopes in field `0xFD`), use `set_msgpack_field` so the value is stored as native MessagePack rather than wrapped as raw binary bytes.
- **Opportunistic size budget:** Default opportunistic content ceiling is 287 bytes before title, fields, serialization, and recipient stamp overhead. Oversized messages must use `DeliveryMethod::Direct` (Link/Resource) or `DeliveryMethod::Propagated`.
- **Stamps & tickets:** LXMF 1.3.x supports fractional stamp costs and recipient-issued tickets; never treat an unpacked signature alone as proof of a valid stamp without checking the router's stamp policy.

## Next steps

- Build structured turn-based apps over LXMF fields in [Building games with LRGP](building-lrgp-games.md).
- For `no_std` microcontrollers, see [Embedded Lite & Handheld FFI](embedded-lite-and-handheld.md).
