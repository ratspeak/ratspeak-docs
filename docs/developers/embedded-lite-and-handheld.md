---
sidebar_label: Embedded Lite & FFI
description: Deep technical reference for no_std rsReticulumLite, rsLXMFLite, and the ratspeak-handheld Rust-to-C staticlib FFI bridge on ESP32-S3.
---

# Embedded Lite crates and handheld FFI

Ratspeak's embedded stack brings byte-exact Reticulum and LXMF to memory-constrained microcontrollers with **`no_std`** Rust, allocation-free protocol crates, and fixed-capacity tables. Firmware supplies clocks, cryptographic entropy, persistent storage, and radio/TCP I/O.

## Architecture & Rust↔C FFI boundary

```mermaid
flowchart TB
    classDef rsAccent stroke-width:1.5px
    classDef rsWarn stroke-width:1.5px
    classDef rsMuted stroke-width:1.25px

    FW["<b>ESP32-S3 C++ Firmware (ratspeak-handheld)</b><br/>LVGL UI · Radio HAL (SX1262 / LR1110) · Wi-Fi · LittleFS / SD"]:::rsAccent
    ABI["<b>C ABI Static Library (libratspeak_protocol.a)</b><br/>ratspeak_protocol.h · Caller-owned buffers · Zero-unwind · Resumable PoW"]:::rsWarn
    LITE["<b>no_std Rust Protocol Core (Rust 1.87+)</b><br/>rns-lite-core · lxmf-lite-core · lxst-embedded / lxst-codec2"]:::rsMuted

    FW <-->|"C FFI + caller buffers"| ABI <-->|"no_std calls"| LITE
```

## 1. `rsReticulumLite` (`rns-lite-core`)

`rns-lite-core` 0.2.0 is a `no_std`, allocation-free port of `rsReticulum` 1.6.0 (MSRV **Rust 1.87+**). It implements packet encoding, signed announces, path discovery, transport forwarding, TCP client tunnel synthesis, Link handshakes, session encryption, proofs, optional IFAC, persistent ratchet/known-destination codecs, and LoRa split framing with airtime limiting and CSMA backoff. Its `StampPolicy` follows Reticulum 1.6.2: network stamps are generated and enforced by default.

### Node profiles (`MicroNode`, `SmallNode`, `LiteNode`)

| Profile | Intended hardware | Memory strategy |
|---|---|---|
| **`MicroNode`** | Tight internal-RAM targets | Fixed small tables; tests hold the node to a **33 KiB** budget. Its path-request stamper searches one stamp at a time. |
| **`SmallNode`** | PSRAM-backed targets | Larger path, announce, and known-destination tables in caller-owned memory. |
| **`LiteNode<...>`** | Custom MCU integrations | Generic const-sized tables tailored to your exact RAM budget. |

The handheld FFI compiles its own `LiteNode` sizes, one per firmware profile: `profile-small` for T-Deck Plus, T-Pager, and ThinkNode M9, and `profile-micro` for Cardputer Adv.

### Resource transfer ceiling (3,659 bytes)

Local Reticulum Resource transfers sent or received by `rns-lite-core` are bounded to **3,659 bytes** of data per transfer (encrypted, uncompressed, single-segment). Forwarding third-party Resource packets between other nodes is **not** subject to this cap.

### Example: building & draining a path request

Directly from `rsReticulumLite/examples/path_request.rs` (run on host with `cargo +1.89.0 run --example path_request --locked`):

```rust
use rns_lite_core::{LiteConfig, MicroNode, OutboundReason};

fn main() {
    let mut node = MicroNode::new(LiteConfig::ESP32_LORA_TRANSPORT_MICRO, [0xa5; 16])
        .expect("reviewed MicroNode profile");

    let destination = [0x42; 16];
    let request_tag = [0x7c; 16];
    node.request_path(&destination, &request_tag, 1, 0)
        .expect("request packet fits the fixed buffer");

    // Select & take ownership of the queued outbound frame before handing it to a radio driver
    let queued = *node
        .retained_outbound_select(0, 0, [0, 1, 0, 0, 0, 0, 0])
        .expect("path request was queued");
    assert!(node.retained_outbound_take(queued.delivery.identity));
    assert_eq!(queued.frame.reason, OutboundReason::PathRequest);
}
```

### Pinning & cross-check verification

`rsReticulumLite` is consumed from a pinned Git commit (not crates.io):

```toml
[dependencies]
rns-lite-core = { git = "https://github.com/ratspeak/rsReticulumLite.git", rev = "<pinned-commit>" }
```

`TRUSTED_REF` pins the exact `rsReticulum` revision (currently the 1.6.0 release) used by `./scripts/test-matrix.sh` (host unit tests, ARM/RISC-V bare-metal builds, Clippy, rustdoc, and byte-exact parity tests against full `rsReticulum`).

## 2. `rsLXMFLite` (`lxmf-lite-core`)

`lxmf-lite-core` 0.2.0 is a `no_std`, zero-allocation LXMF codec built on `rns-lite-core` and ported from `rsLXMF` 1.6.0 (MSRV **Rust 1.87+**). It follows LXMF 1.3.2's stamp and node-announce rules.

- **Zero-alloc field parsing (`LxmfFieldScratch`):** Incoming parsers take a caller-owned **1 KiB `LxmfFieldScratch`** buffer, supporting up to **64 outer fields**, max nesting depth **8**, full-width integer IDs, and rejecting duplicate outer IDs. Malformed optional fields do not corrupt preserved message bytes.
- **Delivery codecs:** Single-packet opportunistic encryption (`seal_opportunistic` + `ticket_stamp`), Link/Resource builders (`build_link` / `parse_link`), canonical `*_with_fields` builders, audio `[mode, binary]` fields, and client-side propagation wrapping/retrieval (does not run a propagation server or compression).
- **Resumable stamps:** Stamps are generated over the material itself, as LXMF 1.3.2 makes them, in resumable steps that keep the UI responsive. Validating an older expanded stamp streams the workblock preparation instead of allocating the large workblock. Firmware supplies fresh entropy and enforces cost, iteration, and elapsed-time limits.
- **Caller-owned policy:** Signature validation does **not** enforce recipient stamp costs, message age, or replay policy; firmware must enforce those policies explicitly.

### Example: building & validating a Link message without allocation

Directly from `rsLXMFLite/examples/link_message.rs` (run on host with `cargo +1.96.0 run --example link_message --locked`):

```rust
use lxmf_lite_core::{LxmfFieldScratch, build_link, parse_link};
use rns_lite_core::LocalIdentity;

fn main() {
    let source = LocalIdentity::from_private_key(&[0x11; 64]);
    let recipient = LocalIdentity::from_private_key(&[0x22; 64]);
    let mut packed = [0u8; 500];
    let mut build_scratch = [0u8; 500];
    let mut destination = [0u8; 16];
    let mut message_id = [0u8; 32];

    let len = build_link(
        &source,
        recipient.public_key(),
        1_750_000_000.0,
        b"hello",
        b"from a bounded MCU codec",
        &mut packed,
        &mut build_scratch,
        &mut destination,
        &mut message_id,
    )
    .expect("message fits the fixed buffers");

    let mut parse_scratch = [0u8; 500];
    let mut field_scratch = LxmfFieldScratch::new();
    let view = parse_link(
        &recipient,
        &packed[..len],
        source.public_key(),
        &mut parse_scratch,
        &mut field_scratch,
    )
    .expect("freshly built message validates");

    assert_eq!(view.title, b"hello");
}
```

Both `RNS_LITE_REF` (pinned `rsReticulumLite`) and `TRUSTED_REF` (pinned `rsReticulum` 1.6.0 and `rsLXMF` 1.6.0) are validated by `./scripts/test-matrix.sh`.

## 3. `ratspeak-handheld` Rust↔C FFI (`protocol/`)

Ratspeak Handheld 2.4.0 builds on rsReticulumLite 0.2.0 and rsLXMFLite 0.2.0. `ratspeak-handheld` compiles `rns-lite-core`, `lxmf-lite-core`, `lxst-embedded`, and `lxst-codec2` into pre-built Xtensa static archives (`protocol/prebuilt/xtensa-esp32s3/{small,micro}/libratspeak_protocol.a`), exposed to ESP32-S3 C++ firmware through `protocol/include/ratspeak_protocol.h`.

### ABI & memory ownership contract

- **Opaque context, strict ownership:** Create with `rs_handheld_rns_init(&ctx)`, destroy exactly once with `rs_handheld_rns_shutdown(ctx)`. No Rust allocation is freed by C, and no C allocation is freed by Rust. All functions are thread-compatible but not internally synchronized (caller serializes access per context).
- **Caller-owned transport & scratch buffers:** Firmware queries transport size/alignment, allocates the node buffer (`SMALL` in PSRAM on T-Deck Plus / T-Pager / ThinkNode M9; `MICRO` in internal RAM on Cardputer Adv, where the firmware budgets 34 KiB for it), and passes it to `rs_handheld_rns_open_transport` (which constructs the node in place without a node-sized stack temporary). Teardown order is strict: close resources → `rs_handheld_rns_shutdown(ctx)` → `free(buf)`.
- **Key hygiene:** Raw private keys are 64 bytes (`X25519 priv 32 || Ed25519 seed 32`). Rust zeroizes its internal copy on shutdown or replacement; firmware must wipe exported key and ratchet-ring buffers after durable writes.
- **Zero-unwind panic contract:** Unwinding **never** crosses the C FFI boundary. Host test builds catch Rust panics and return `RS_HANDHELD_ERR_INTERNAL` (`255`). Firmware builds compile with `panic = abort`; a panic aborts and the hardware watchdog resets the device.
- **Status enum (`rs_handheld_status_t`):** `int`-sized (`#[repr(i32)]`; do **not** compile with `-fshort-enums`) covering `RS_HANDHELD_OK` (`0`), `ERR_INVALID_ARG` (`1`), `ERR_CAPACITY` (`2`), `ERR_CRYPTO` (`3`), `ERR_NOT_READY` (`4`), `ERR_UNSUPPORTED` (`5`), `ERR_RETRY` (`6` — transient entropy collision, retry with fresh CSPRNG bytes), `ERR_SOURCE_UNKNOWN` (`7`), `RS_HANDHELD_PENDING` (`8` — waiting on local stamp work), and `ERR_INTERNAL` (`255`).

### Resumable stamp C API

Firmware slices stamp work across UI ticks. Costs are 8.8 fixed point (`256` per unit), up to `RS_HANDHELD_STAMP_COST_MAX_FP` (`25600`, a cost of `100.0`), and a step tries at most `RS_HANDHELD_STAMP_STEP_MAX` (`16384`) candidates. The `hash` argument (`rs_handheld_sha256_fn`) runs each candidate through a hardware SHA-256 engine; pass `NULL` to hash in software. Every stamp a hardware hash finds is checked again in software; in a stamp job, a disagreement returns `RS_HANDHELD_ERR_INTERNAL`, and the job must be destroyed.

A message or propagation stamp is searched over its 32-byte material, the message ID or transient ID:

```c
rs_handheld_stamp_t *job = NULL;
/* cost_fp: 22.5 = 5760; seed_32 is fresh CSPRNG output; NULL hash = software SHA-256 */
rs_handheld_status_t st = rs_handheld_stamp_create(material_32, 5760, seed_32, NULL, &job);

rs_handheld_stamp_progress_t prog;
while (st == RS_HANDHELD_OK) {
    st = rs_handheld_stamp_step(job, 1024, &prog); /* at most RS_HANDHELD_STAMP_STEP_MAX */
    if (st != RS_HANDHELD_OK || prog.state >= 2) break; /* 2=complete, 3=exhausted, 4=cancelled */
    /* yield to LVGL / radio loop; rs_handheld_stamp_cancel(job) at your time limit */
}
rs_handheld_stamp_destroy(job); /* NULL is a no-op */
```

On completion, `prog.stamp` holds the stamp and `prog.value_fp` its value. The caller bounds elapsed time.

Network stamps use `rs_handheld_network_stamp_create` / `_step` / `_destroy`. Kind `0` is a destination stamp over 90 bytes of material, kind `1` an initiator Link key, and kind `2` a path-request stamp over the destination hash and request tag. Link keys need the CSPRNG `fill` callback and are stepped in batches of `RS_HANDHELD_LINK_BATCH`; a finished Link key is a private key, so wipe it after use.

- `rs_handheld_rns_destination_stamp_status` reports when an endpoint (`0` delivery, `1` voice) needs a destination stamp, with its material and cost; `rs_handheld_rns_install_destination_stamp` installs the 14-byte result.
- `rs_handheld_rns_request_path` returns `RS_HANDHELD_PENDING` while the request waits for its stamp; advance it with `rs_handheld_rns_step_path_stamp`.
- As responder, `rs_handheld_rns_link_request_check` refuses a link request whose stamp is below the endpoint's cost.

### Rebuilding `libratspeak_protocol.a` (`build-xtensa.sh`)

Normal handheld firmware builds (`make package DEVICE=tdeck`) link the committed `.a` archives so firmware contributors do **not** need an Xtensa Rust toolchain. When modifying `protocol/` or updating Lite crates, rebuild both profiles deterministically with `protocol/build-xtensa.sh`:

```bash
cd ratspeak-handheld/protocol
./build-xtensa.sh
```

`build-xtensa.sh` validates the pinned `esp` toolchain against `tools/release_identity.json`, remaps stage/registry/sysroot paths for reproducible builds, compiles `small` and `micro` offline with `--profile xtensa` (`opt-level=s`, fat LTO, `codegen-units=1`, `panic=abort`, `-Zbuild-std=core,alloc`), and writes cryptographic hashes and source commits to `prebuilt/xtensa-esp32s3/PROVENANCE.txt`.

## Next steps

- Build and flash a handheld from source in [Build T-Deck Plus from source](/tutorials/flashing-from-source/lilygo-tdeck).
- Compare desktop/mobile crates in [Developers overview](overview.md).
