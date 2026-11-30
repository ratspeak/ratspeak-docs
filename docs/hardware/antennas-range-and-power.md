---
sidebar_label: Antennas, range & LoRa bands
description: Practical guide to LoRa antennas, realistic range factors, transmit power, regional ISM bands, and spreading-factor airtime tradeoffs.
---

# Antennas, range, and regional LoRa bands

A reliable LoRa link depends on matched radio settings, antenna tuning, line-of-sight placement, and local regulatory limits. Advertised "50 km" marketing claims reflect unobstructed hilltop-to-hilltop tests — always test on your real route.

:::danger[Never transmit without an antenna]
Always attach a matched antenna before powering on a LoRa radio. Transmitting into an open or damaged SMA/u.FL connector can permanently damage the transmitter.
:::

## Choosing an antenna

Check two things before connecting any antenna:
1. **Frequency tuning:** Match your exact band (`868 MHz` vs `915 MHz` vs `433 MHz`). A generic "900 MHz" stub often performs poorly on one or both sub-bands.
2. **Connector polarity:** **SMA** (male pin inside plug) and **RP-SMA** (female socket inside plug) share identical threads — verify the center pin visually. Handle tiny u.FL / IPEX board sockets gently without twisting.

| Antenna type | Typical gain | Pattern & best use |
|---|---|---|
| **Short stub / whip** | `0 – 2 dBi` | Portable handhelds; convenient, sensitive to body/hand detuning. |
| **1/4-wave or 1/2-wave dipole** | `2 – 3 dBi` | Best all-around indoor/window/portable upgrade; wide vertical beamwidth. |
| **Outdoor fiberglass collinear** | `5 – 8 dBi` | Fixed rooftops/masts covering peers in all directions (flatter donut pattern — can overshoot nearby ground nodes if mounted too high). |
| **Directional Yagi / panel** | `9 – 14 dBi` | Point-to-point fixed backhaul between two known sites; rejects off-axis interference. |

Higher dBi does **not** add energy — it focuses radiation into a narrower beam. Account for coaxial cable loss (keep feedlines short or use LMR-400 for long mast runs).

## Illustrative range expectations

Real-world range depends heavily on terrain, building materials, antenna height, and LoRa preset (slower presets add link margin at the cost of airtime). Typical ballpark ranges on sub-GHz LoRa with a properly tuned antenna:

| Environment | Typical ballpark range | Main limiting factor |
|---|---|---|
| **Dense urban / indoors** | `0.5 – 2 km` | Concrete, steel, low-E glass, urban noise floor |
| **Suburban / rooftop to handheld** | `2 – 8 km` | Trees, rooflines, Fresnel zone obstruction |
| **Rural / rolling hills** | `8 – 20 km` | Terrain ridges and antenna elevation |
| **Clear hilltop line-of-sight** | `20 – 60+ km` | Curvature of the earth and local noise floor |

Always verify **two-way** delivery: hearing a high-power hilltop node does not prove your handheld can reach back.

## Transmit power conversions

| TX power | Approximate power | Typical use |
|---|---|---|
| `10 dBm` | `10 mW` | Short-range testing / low battery draw |
| `14 dBm` | `25 mW` | Standard EU868 ERP ceiling (14 dBm / 25 mW on main 868 MHz sub-bands) |
| `17 dBm` | `50 mW` | Ratspeak Medium Fast default where permitted |
| `20 dBm` | `100 mW` | Common SX1276/SX1262 high-output setting |
| `22 dBm` | `158 mW` | SX1262 hardware maximum (verify regional ERP/EIRP limits) |

More power cannot fix a mismatched antenna, wrong frequency/preset, or obstructed hill.

## Regional LoRa bands quick reference

:::caution[Verify local radio regulations before transmitting]
The table below summarizes common license-free ISM sub-bands for orientation only and is **not legal advice**. Antenna gain counts toward ERP/EIRP ceilings, and sub-band rules change by country. Always check your national telecom regulator.
:::

| Region | Common sub-band | Software default | Typical regulatory notes |
|---|---|---|---|
| **US / Canada (FCC Part 15.247)** | `902 – 928 MHz` | `915.0 MHz` | No fixed duty-cycle cap; max 1 W (+30 dBm) TX / 36 dBm EIRP under DTS/FHSS rules (check 500 kHz vs narrowband rules). |
| **Europe (ETSI EN 300 220)** | `863 – 870 MHz` | `868.0 MHz` | `868.0–868.6 MHz`: **1% duty cycle**, 14 dBm ERP. `869.4–869.65 MHz` (g3): **10% duty cycle**, up to 27 dBm ERP (verify country adoption). |
| **Australia / NZ** | `915 – 928 MHz` | `915.0 MHz` | Up to 1 W EIRP across `915–928 MHz` (AU) / `921.5–928 MHz` (NZ). |
| **Asia-Pacific (AS923)** | `920 – 925 MHz` | `923.0 MHz` | Varies significantly by country (Japan, Korea, Singapore, Taiwan); check local LBT/duty-cycle limits. |
| **433 MHz ISM (ITU Region 1)** | `433.05 – 434.79 MHz` | `433.0 MHz` | Often 10 mW ERP / 10% duty cycle; not a handheld preset. |

For EU868 RNodes managed by `rnsd-rs`, configure duty-cycle caps directly in the interface block (`airtime_limit_long = 1.0`).

## Spreading factor & airtime tradeoffs

Each step up in Spreading Factor (SF) roughly **doubles time-on-air** and halves throughput while adding ~2.5 dB of receiver sensitivity:

| Preset style (250 kHz BW, CR 4/5) | SF | Approx. 50-byte packet airtime | Tradeoff |
|---|---|---|---|
| **Short / Fast** | `SF7` | ~25–35 ms | High throughput, short range, lowest airtime |
| **Medium Fast (Ratspeak default)** | `SF9` | ~90–120 ms | Balanced range, speed, and EU868 airtime |
| **Long / Slow** | `SF11 – SF12` | ~350–800+ ms | Maximum link margin, high collision & duty-cycle cost |

## Next steps

- Configure LoRa presets and RNode interfaces in [LoRa and RNode](../networking/lora-and-rnode.md).
- Compare handheld and RNode hardware in [Buying guide & boards](rnode-and-supported-boards.md).
