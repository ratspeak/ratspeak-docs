---
sidebar_label: Embedded Lite & FFI
description: Architecture of no_std rsReticulumLite, rsLXMFLite, and the ratspeak-handheld Rust-to-C staticlib FFI bridge for ESP32-S3.
---

# Embedded Lite crates and handheld FFI

Ratspeak's embedded stack brings byte-exact Reticulum and LXMF to memory-constrained microcontrollers without heap allocation or `std`.

## Architecture & memory boundary

```mermaid
flowchart TB
    FW["ESP32-S3 C++ Firmware (ratspeak-handheld)<br/>LVGL UI · Radio HAL (SX1262 / LR1110) · Wi-Fi · LittleFS / SD · Clocks & RNG"]
    ABI["C ABI Static Library (libratspeak_protocol.a + ratspeak_protocol.h)<br/>Caller-owned buffers · Zero-unwind panic boundary · Resumable PoW jobs"]
    LITE["no_std Rust Protocol Core (Rust 1.87+)<br/>rsLXMFLite (lxmf-lite-core) · rsReticulumLite (rns-lite-core) · lxst-embedded / lxst-codec2"]
    FW <-->|C FFI calls + caller buffers| ABI <--> LITE
```

## `rsReticulumLite` (`rns-lite-core`)

`rns-lite-core` is a `no_std`, allocation-free port of `rsReticulum` (MSRV **Rust 1.87+**) with fixed-capacity tables. Firmware supplies clocks, cryptographic entropy, persistent storage, and radio/TCP I/O.

- **Capabilities:** Packet encoding, signed announces, path discovery, transport forwarding, TCP tunnel synthesis, Link handshakes, session encryption, proofs, optional IFAC, persistent ratchets, and LoRa split framing + CSMA backoff.
- **Node profiles:** Pre-sized `MicroNode` and `SmallNode` profiles, plus custom fixed capacities via `LiteNode`.
- **Resource ceiling:** Local Resource transfers sent or received by `rns-lite-core` are bounded to **3,659 bytes** (encrypted, uncompressed, single-segment). Forwarding third-party Resource packets between other nodes is not subject to this cap.
- **Verification:** `TRUSTED_REF` pins the exact upstream `rsReticulum` revision used for byte-exact host cross-check tests (`./scripts/test-matrix.sh`, covering host tests, ARM/RISC-V bare-metal builds, and vector parity).

```toml
[dependencies]
rns-lite-core = { git = "https://github.com/ratspeak/rsReticulumLite.git", rev = "<pinned-commit>" }
```

## `rsLXMFLite` (`lxmf-lite-core`)

`lxmf-lite-core` is a `no_std`, zero-allocation LXMF codec built on `rns-lite-core` (MSRV **Rust 1.87+**):

- **Zero-alloc field parsing:** Readers take a caller-owned 1 KiB `LxmfFieldScratch` (up to **64 outer fields**, max nesting depth **8**, rejecting duplicate outer IDs).
- **Delivery codecs:** Opportunistic single-packet (`seal_opportunistic`), Link/Resource messages, audio `[mode, binary]` fields, and client-side propagation wrapping/retrieval (does not run a propagation server or compression).
- **Resumable streaming PoW:** Stamp generation and verification stream workblock preparation without allocating a multi-megabyte workblock — letting firmware bound CPU per UI tick.
- **Verification:** `RNS_LITE_REF` and `TRUSTED_REF` pin exact cross-check revisions in `./scripts/test-matrix.sh`.

## `ratspeak-handheld` Rust↔C FFI (`protocol/`)

`ratspeak-handheld` compiles `rns-lite-core`, `lxmf-lite-core`, `lxst-embedded`, and `lxst-codec2` into a pre-built Xtensa static library (`libratspeak_protocol.a`) exposed to the ESP32-S3 C++ firmware through `protocol/include/ratspeak_protocol.h`:

- **Memory profiles:** `profile-small` (PSRAM-backed for T-Deck Plus, T-Pager, ThinkNode M9) vs. `profile-micro` (tight ≤ 32 KB internal RAM budget for Cardputer Adv).
- **Caller-owned buffers & zero-unwind:** Firmware allocates working buffers and passes slices across the C ABI; panics never unwind across FFI.
- **Rebuilding the Rust core:** Normal firmware builds (`make package DEVICE=tdeck`) consume the committed `.a` archives so contributors do not need an Xtensa Rust toolchain unless modifying `protocol/` (`cd protocol && ./build-xtensa.sh`).

## Next steps

- Build and flash a handheld from source in [Build T-Deck Plus from source](/tutorials/flashing-from-source/lilygo-tdeck).
- Compare desktop/mobile crates in [Developers overview](overview.md).
