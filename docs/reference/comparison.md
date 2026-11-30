---
sidebar_label: Ratspeak vs other clients
description: Honest comparison of Ratspeak with Sideband, NomadNet, Meshtastic, Signal, and Briar so you can pick the right tool.
---

# Ratspeak vs. other clients and meshes

Ratspeak is part of the wider Reticulum ecosystem and interoperates directly with other Reticulum/LXMF apps. Here is how it compares to sibling clients and neighboring tools.

## Reticulum & LXMF clients

| Feature | **Ratspeak** | **Sideband** | **NomadNet** |
|---|---|---|---|
| **Implementation** | Rust (`rsReticulum` + `rsLXMF` + Tauri 2) | Python (`RNS` + `LXMF` + Kivy) | Python (`RNS` + `LXMF` + terminal UI) |
| **Platforms** | macOS, Linux, Windows, Android, iOS (TestFlight) + Handheld firmware | Linux, macOS, Android | Linux, macOS, Termux, SSH/headless |
| **LXMF Messaging** | Yes (interoperates with Sideband & NomadNet) | Yes | Yes |
| **Telemetry / Mapping** | Basic peer/network map | Full telemetry, sensor plugins & maps | Page/file browsing (Micron pages) |
| **Channels (group rooms)** | Built-in hub-hosted Channels | — | — |
| **Voice** | Voice memos + experimental `rsLXST` calls | Voice memos + LXST calls | — |
| **Games (LRGP)** | Built-in Chess, Tic-Tac-Toe, Four in a Row | Fallback text only | Fallback text only |
| **BIP-39 phrase & YubiKey** | 12-word recovery phrase + desktop YubiKey PIV | Key file backup | Key file backup |
| **Best for** | Modern desktop/mobile/handheld daily driver with zero Python setup | Telemetry, field mapping, mature Android RNode workflows | Terminal power users, Micron pages, SSH over low bandwidth |

## Mesh & encrypted messaging ecosystems

| Dimension | **Ratspeak (Reticulum)** | **Meshtastic** | **Signal** | **Briar** |
|---|---|---|---|---|
| **Works without internet** | Yes (LoRa, LAN, BLE, serial, packet radio) | Yes (LoRa flood mesh) | No (requires internet) | Local Wi-Fi/BT, plus Tor over internet |
| **Scales across internet + radio seamlessly** | Yes (any medium, cryptographic routing) | Limited (MQTT bridges) | Internet only | Tor / local only |
| **Phone number / central server** | Neither | Neither | Phone number + central servers | Neither |
| **LoRa routing model** | Path-table routing + encrypted links + store-and-forward | Managed flooding (channel-oriented) | N/A | N/A |
| **Strongest fit** | Hybrid internet + off-grid LoRa/LAN private networks & custom apps | Simple off-grid group LoRa broadcast/GPS tracking | Mainstream private messaging with strong metadata resistance | High-threat activist messaging over Tor/offline sync |

## When to use Ratspeak

- You want **one native app** (macOS/Linux/Windows/Android/iOS) or **standalone ESP32 handheld** that speaks Reticulum/LXMF with zero Python setup.
- You want **hybrid meshes** where LoRa handhelds, LAN devices, and VPS backbones route seamlessly under one address space.
- You want to build **Rust-native** Reticulum/LXMF tools, daemons (`rnsd-rs`, `lxmd-rs`), or MCU firmware (`rsReticulumLite`, `rsLXMFLite`).
