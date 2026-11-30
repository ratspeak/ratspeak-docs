---
sidebar_label: Building games with LRGP
description: Build peer-to-peer turn-based games over LXMF with lrgp-rs (Rust) and lrgp-py (Python), including session lifecycle and wire validation.
---

# Building games with LRGP

**LRGP** (Lightweight Reticulum Gaming Protocol) carries peer-to-peer turn-based games inside ordinary LXMF messages — no central game server required. Built-in games include **Tic-Tac-Toe**, **Chess**, and **Four in a Row**.

## Session lifecycle

```mermaid
stateDiagram-v2
    [*] --> Pending: challenge
    Pending --> Active: accept
    Pending --> Declined: decline
    Pending --> Expired: pending TTL
    Active --> Active: move / draw_offer / draw_decline
    Active --> Finished: terminal move / resign / draw_accept
    Active --> Expired: active TTL
```

Every LRGP envelope carries five compact keys (`a` app/version, `c` command, `s` 16-hex session ID, `p` game payload, `n` 8-byte replay nonce) in LXMF fields `0xFB` (`lrgp.v1`) and `0xFD` (MessagePack envelope), capped at **200 packed bytes**. Standard LXMF body text carries a human-readable fallback for non-LRGP clients.

## Rust (`lrgp::protocol`, MSRV 1.87+)

Pin `lrgp-rs` (`v0.4.1`) in `Cargo.toml` and start with `lrgp::protocol` (excerpt from CI-compiled `lrgp-rs/examples/basic_envelope.rs`):

```rust
use std::collections::HashMap;
use lrgp::protocol::*;

fn main() {
    // 1. Pack & budget-check a challenge envelope
    let env = pack_envelope("ttt", 1, "challenge", "a1b2c3d4e5f60718", None, None).unwrap();
    let size = validate_envelope_size(&env).unwrap();
    assert!(size <= ENVELOPE_MAX_PACKED);

    // 2. Pack a move payload into LXMF fields 0xFB & 0xFD
    let mut payload = HashMap::new();
    payload.insert("i".to_string(), rmpv::Value::Integer(4.into()));
    payload.insert("b".to_string(), rmpv::Value::String("____X____".into()));
    payload.insert("n".to_string(), rmpv::Value::Integer(1.into()));
    payload.insert("t".to_string(), rmpv::Value::String("remote_identity".into()));
    payload.insert("x".to_string(), rmpv::Value::String("".into()));

    let move_env = pack_envelope("ttt", 1, "move", "a1b2c3d4e5f60718", Some(payload), None).unwrap();
    let lxmf_fields = pack_lxmf_fields(&move_env).unwrap();

    // 3. Extract & inspect on the receiving side
    let extracted = unpack_envelope(&lxmf_fields).unwrap().unwrap();
    assert_eq!(value_as_str(extracted.get(KEY_COMMAND).unwrap()).unwrap(), "move");
}
```

:::warning[Embedding with `lxmf-core`]
Install values returned by `pack_lxmf_fields` using `set_msgpack_field` (not `set_field`), so `0xFB` and `0xFD` remain native MessagePack rather than binary blobs.
:::

To add a full game in Rust, implement `GameApp`, validate every move deterministically against local state, register it with `LrgpRouter` (and `apps::builtin_games()` if adding to the built-in set), and always pass the **authenticated LXMF sender hash** into router dispatch. See `lrgp-rs/examples/{session_lifecycle,tictactoe_game,chess_game}.rs`.

## Python (`lrgp-py`)

Subclass `GameBase` and implement its five hooks (`handle_incoming`, `handle_outgoing`, `validate_action`, `get_session_state`, `render_fallback`), routing all network traffic through `LrgpRouter`:

```python
from lrgp.app_base import GameBase


class CoinFlipGame(GameBase):
    app_id = "coin"
    version = 1
    display_name = "Coin Flip"
    icon = "coin"
    session_type = "single_round"
    min_players = 2
    max_players = 2
    validation = "both"
    actions = ["challenge", "accept", "decline", "move"]
    preferred_delivery = {
        "challenge": "opportunistic",
        "accept": "opportunistic",
        "decline": "opportunistic",
        "move": "opportunistic",
    }
    ttl = {"pending": 86400, "active": 3600}
```

## Security & determinism rules

- **Authenticate at the LXMF boundary:** Never trust a sender field inside a payload or display name — bind sessions strictly to the authenticated remote LXMF hash.
- **Handle retransmissions idempotently:** `LrgpRouter` maintains a bounded replay cache (512 nonces per identity/session scope, 1,024 scopes, 10-minute TTL).
- **Respect the 200-byte envelope cap:** Send compact move deltas (like UCI chess moves `e2e4` or a column index), reconstructing board state deterministically on both peers.

## Next steps

- Review the wire spec summary in [LRGP reference](lrgp.md) and `lrgp-rs/SPEC.md`.
- Try the built-in games in [Games](../using-ratspeak/games.md).
