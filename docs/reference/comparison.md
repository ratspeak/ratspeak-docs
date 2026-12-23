---
title: Reticulum vs Meshtastic, Sideband & NomadNet Comparison
sidebar_label: Ratspeak vs other clients
description: Honest comparison of Ratspeak with Sideband, NomadNet, Meshtastic, Signal, and Briar so you can pick the right tool.
---

# Ratspeak vs. other clients and meshes

**Ratspeak** (2.0.0) and **Ratspeak Core** (1.0.0) are installed together on desktop and mobile as part of the wider Reticulum ecosystem, and interoperate directly with other Reticulum and LXMF apps. Here is how they compare to sibling clients and neighboring tools.

## Reticulum & LXMF clients

| Feature | **Ratspeak + Ratspeak Core** | **Sideband** | **NomadNet** |
|---|---|---|---|
| **Implementation** | Rust (`rsReticulum` 1.6.0 + `rsLXMF` 1.6.0 + Tauri 2) | Python (`RNS` + `LXMF` + Kivy) | Python (`RNS` + `LXMF` + terminal UI) |
| **Platforms** | macOS 13+, Linux (plus headless `ratspeakd`), Windows, Android 9+, iOS 17+ + Ratspeak Handheld 2.4.0 | Linux, macOS, Android | Linux, macOS, Termux, SSH/headless |
| **LXMF Messaging** | Yes (interoperates with Sideband & NomadNet) | Yes | Yes |
| **Telemetry / Mapping** | Basic peer/network map (in Ratspeak Core) | Full telemetry, sensor plugins & maps | Page/file browsing (Micron pages) |
| **Channels (group rooms)** | Built-in hub-hosted Channels | — | — |
| **Voice** | Voice memos + experimental `rsLXST` calls | Voice memos + LXST calls | — |
| **Games (LRGP)** | Built-in Chess, Tic-Tac-Toe, Four in a Row | Fallback text only | Fallback text only |
| **BIP-39 phrase & YubiKey** | 12-word recovery phrase + desktop YubiKey PIV (in Ratspeak Core) | Key file backup | Key file backup |
| **Best for** | Native desktop, mobile, and handheld daily driver with zero Python setup | Telemetry, field mapping, mature Android RNode workflows | Terminal power users, Micron pages, SSH over low bandwidth |

## Mesh & encrypted messaging ecosystems

| Dimension | **Ratspeak (Reticulum)** | **Meshtastic** | **Signal** | **Briar** |
|---|---|---|---|---|
| **Works without internet** | Yes (LoRa, LAN, BLE, serial, packet radio) | Yes (LoRa flood mesh) | No (requires internet) | Local Wi-Fi/BT, plus Tor over internet |
| **Routes across internet and radio** | Yes (any medium, cryptographic routing) | Limited (MQTT bridges) | Internet only | Tor / local only |
| **Phone number / central server** | Neither | Neither | Phone number + central servers | Neither |
| **LoRa routing model** | Path-table routing + encrypted links + store-and-forward | Managed flooding (channel-oriented) | N/A | N/A |
| **Strongest fit** | Hybrid internet + off-grid LoRa/LAN private networks & custom apps | Simple off-grid group LoRa broadcast/GPS tracking | Mainstream private messaging with strong metadata resistance | High-threat activist messaging over Tor/offline sync |

## When to use Ratspeak

- You want **native desktop and mobile apps** (**Ratspeak Core** and **Ratspeak** on macOS, Linux, Windows, Android, and iOS) or a **standalone ESP32 handheld** (**Ratspeak Handheld**) that speak Reticulum and LXMF with zero Python setup.
- You want **hybrid meshes** where LoRa handhelds, LAN devices, and VPS backbones route together under one address space.
- You want to build **Rust-native** Reticulum/LXMF tools, daemons (`rnsd-rs`, `lxmd-rs`, `ratspeakd`), or MCU firmware (`rsReticulumLite`, `rsLXMFLite`).
