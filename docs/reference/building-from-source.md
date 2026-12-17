---
sidebar_position: 3
description: Build Ratspeak Core 1.0.0, Ratspeak 2.0.0, and the standalone rsReticulum 1.6.0 and rsLXMF 1.6.0 tools from source across desktop and mobile.
---

# Building from source

Use this guide to build **Ratspeak Core 1.0.0** and **Ratspeak 2.0.0**, or the standalone **rsReticulum 1.6.0** and **rsLXMF 1.6.0** command-line tools. For ordinary installs, follow [Install & platform setup](../getting-started/install-and-platform-setup.md) and install both apps together on every platform. Desktop installers are strictly separate per app. For iPhone and iPad builds, see the [download page](https://ratspeak.org/download.html#mobile).

## Six-repository layout

The shell examples use Bash on macOS and Linux, or Git Bash on Windows. Place all six repositories side by side in one parent folder:

```bash
mkdir ratspeak-src && cd ratspeak-src
git clone https://github.com/ratspeak/rsReticulum
git clone https://github.com/ratspeak/rsLXMF
git clone https://github.com/ratspeak/rsLXST
git clone https://github.com/ratspeak/lrgp-rs
git clone https://github.com/ratspeak/ratspeak-core
git clone https://github.com/ratspeak/Ratspeak
```

| Repository | Version | Role |
|---|---|---|
| [rsReticulum](https://github.com/ratspeak/rsReticulum) | `1.6.0` | Reticulum networking stack and standalone tools. |
| [rsLXMF](https://github.com/ratspeak/rsLXMF) | `1.6.0` | LXMF messaging library and `lxmd-rs`. |
| [rsLXST](https://github.com/ratspeak/rsLXST) | `0.6.0` | Experimental voice stack (non-commercial license). |
| [lrgp-rs](https://github.com/ratspeak/lrgp-rs) | `0.4.3` | Turn-based game protocol. |
| [ratspeak-core](https://github.com/ratspeak/ratspeak-core) | `1.0.0` | Network host (`ratspeakd`), `ratspeakctl`, IPC crates, and Core app. |
| [Ratspeak](https://github.com/ratspeak/Ratspeak) | `2.0.0` | Desktop and mobile messenger app; depends on `../ratspeak-core/crates/...`. |

The resulting directory tree is:

```text
ratspeak-src/
├── rsReticulum/
├── rsLXMF/
├── rsLXST/
├── lrgp-rs/
├── ratspeak-core/
└── Ratspeak/
```

Keep all siblings in place even when disabling optional features such as `lxst-voice`: Cargo still resolves the declared path dependencies. Use a separate folder when building standalone `rsReticulum` and `rsLXMF` tools.

## Reproducible release sources

### Offline source tarballs (recommended)

Each release provides a self-contained source archive with every repository at its pinned commit and vendored crates, plus SHA-256 hashes in `checksums-source.txt`:

- `RatspeakCore-vX.Y.Z-source.tar.gz` (for Ratspeak Core, for example `v1.0.0`)
- `Ratspeak-vX.Y.Z-source.tar.gz` (for Ratspeak, for example `v2.0.0`)

Verify the hash, extract the archive, and build offline with `--offline --locked`:

```bash
sha256sum --strict -c checksums-source.txt
tar -xzf RatspeakCore-v1.0.0-source.tar.gz
```

GitHub's automatic source archive contains only one repository and omits sibling dependencies and vendored crates.

### From Git tags and `release/dependency-set.json`

To reproduce a release from Git instead of a tarball, check out the release tag (`vX.Y.Z`) and the exact 40-character commits listed in `release/dependency-set.json` for each sibling. A crate's Cargo version is not its Git commit. In `ratspeak-core`, verify the sibling commits before building:

```bash
cd ratspeak-core
node scripts/release/source-integrity.mjs verify-local
```

See `ratspeak-core`'s [source-packaging guide](https://github.com/ratspeak/ratspeak-core/blob/v1.0.0/docs/source-packaging.md) for `checkout-release-source.mjs` and Nix packaging details. Keep every workspace lockfile intact (`ratspeak-core/Cargo.lock`, `ratspeak-core/src-tauri/Cargo.lock`, `ratspeak-core/crates/ratspeak-shell/Cargo.lock`, and every `Cargo.lock` in `Ratspeak`: `src-tauri/`, `android/alerts/`, and the messenger crate under `crates/`).

## Common prerequisites

Verified release toolchains from `release/dependency-set.json`:

| Tool | Version |
|---|---|
| Rust (release) | `1.96.0` |
| Rust (MSRV) | `1.90.0` |
| Node.js | `22.22.0` |
| `tauri-cli` | `2.12.4` |
| Java (Android) | `17` |
| Android NDK | `27.0.12077973` |
| Xcode (iOS) | `27.2` |
| iOS SDK | `27.2` |

Install [Rust through rustup](https://www.rust-lang.org/tools/install), select the release toolchain inside `ratspeak-src`, and install the matching Tauri CLI:

```bash
rustup toolchain install 1.96.0
rustup override set 1.96.0
cargo install tauri-cli --version 2.12.4 --locked
```

On Windows, install and override the MSVC toolchain (such as `1.96.0-x86_64-pc-windows-msvc`). Confirm the tools are available:

```bash
git --version
node --version
rustc --version
cargo tauri --version
```

Both frontends are plain HTML, CSS, and JavaScript. There is no `npm install` step. The CSS concatenation script needs Bash (Git Bash supplies it on Windows).

## Platform setup

### macOS desktop

Install Xcode Command Line Tools:

```bash
xcode-select --install
```

For iOS builds, install the full Xcode app (`27.2` with iOS SDK `27.2`), launch it once, and finish installing its components.

### Linux desktop

Install the Tauri 2 prerequisites and native development libraries. On Debian/Ubuntu:

```bash
sudo apt update
sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file \
  libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev \
  libasound2-dev libudev-dev libpcsclite-dev libdbus-1-dev pkg-config
```

To build an AppImage with GStreamer plugins for voice-memo and ringtone playback, also install:

```bash
sudo apt install dpkg-dev gstreamer1.0-plugins-base gstreamer1.0-plugins-good \
  gstreamer1.0-alsa gstreamer1.0-gl
```

Other distributions use different package names; follow [Tauri's prerequisites](https://v2.tauri.app/start/prerequisites/) and install the matching ALSA, udev, PC/SC, and D-Bus development packages.

### Windows desktop

Install Git for Windows, Microsoft C++ Build Tools with **Desktop development with C++**, and the Microsoft Edge WebView2 Runtime if not already present. Use the MSVC Rust toolchain. See [Tauri's Windows prerequisites](https://v2.tauri.app/start/prerequisites/#windows). Run the Bash helper scripts through Git Bash, or put `bash` on your `PATH` when using PowerShell.

### Android

Install Android Studio and SDK Manager components: Android SDK Platform, Platform-Tools, Build-Tools, Command-line Tools, and NDK **27.0.12077973**, with Java **17**. Set `JAVA_HOME`, `ANDROID_HOME`, and `ANDROID_NDK_HOME`, then add the Rust targets:

```bash
rustup target add aarch64-linux-android armv7-linux-androideabi x86_64-linux-android
```

If multiple NDKs are installed on macOS or Linux x86_64, `ratspeak-core/scripts/release/android-sdk-view.mjs` can create a temporary SDK view exposing only `27.0.12077973`.

### iOS

iOS builds require macOS, full Xcode (`27.2`), and CocoaPods:

```bash
rustup target add aarch64-apple-ios aarch64-apple-ios-sim x86_64-apple-ios
brew install cocoapods
```

Physical-device builds require your own Apple development team, provisioning profiles, and matching App Group and entitlements (such as multicast networking) across both apps. Simulator builds cannot verify Bluetooth, Local Network, or device background behavior.

## Build Ratspeak Core (desktop)

:::warning[Use a throwaway folder for development]
A development build opens your real profile unless you pass `--data-dir` or set `RATSPEAK_DATA_DIR`. Always point development runs at a throwaway directory so you do not modify or upgrade a live profile.
:::

Build **Ratspeak Core's host** (`ratspeakd` and `ratspeakctl`) first:

```bash
cd ratspeak-core
cargo build --release -p ratspeak-host --bin ratspeakd --bin ratspeakctl
```

On **Windows and Linux**, stage the debug host sidecar from the `ratspeak-core` repository root before running `cargo tauri dev`:

```bash
bash src-tauri/scripts/build-host-sidecar.sh --debug
```

On **macOS**, point the development app at the host you built: run `cargo tauri dev` from `src-tauri` with `RATSPEAK_HOST_BIN="$PWD/../target/release/ratspeakd"`.

Then build the stylesheet and run or package the Ratspeak Core desktop app:

```bash
bash dashboard/build-css.sh
cd src-tauri
RATSPEAK_DATA_DIR=/tmp/ratspeak-dev cargo tauri dev -- --locked

# Or build a release bundle:
cargo tauri build -- --locked
```

:::note[Default desktop host features]
- To build `ratspeak-host` without the non-commercial `rsLXST` voice feature, pass `--no-default-features` and list the remaining desktop features you need (for example `--features serial,seed,ble,hardware,web-gateway`). Keep `rsLXST` in the sibling layout either way.
:::

## Build Ratspeak (desktop)

Ratspeak requires Ratspeak Core's host to be running against the same profile (`--data-dir` or `RATSPEAK_DATA_DIR`). From the sibling `Ratspeak` repository:

```bash
cd ../Ratspeak
bash dashboard/build-css.sh
cd src-tauri
RATSPEAK_DATA_DIR=/tmp/ratspeak-dev cargo tauri dev -- --locked

# Or build a release bundle:
cargo tauri build -- --locked
```

Desktop installers are built and shipped separately for each app; Ratspeak does not package Ratspeak Core. Bundle outputs land under each repository's `src-tauri/target/release/bundle/`:

- **macOS:** `.app` and `.dmg`
- **Windows:** NSIS installer (`bundle/nsis/*-setup.exe`; Ratspeak's local build also writes an `.msi` under `bundle/msi/`). Official releases ship only the `-windows-x64-setup.exe` installer.
- **Linux:** `.AppImage`, `.deb`, and `.rpm`

Local builds do not inherit official release signing credentials.

## Build for Android

:::caution[Sign both Android APKs with the same key]
Both APKs — **`org.ratspeak.core`** (Ratspeak Core) and **`org.ratspeak.android`** (Ratspeak) — must be signed with the **same signing key**, or they cannot connect on Android. A local or debug APK cannot connect to an official release APK or replace it in place.
:::

1. **Ratspeak Core (`org.ratspeak.core`):** with `ANDROID_HOME`, `ANDROID_NDK_HOME`, and Java 17 set, run from `ratspeak-core`:

   ```bash
   android/build-network-apk.sh --release
   ```

   This writes the APK to `dist/android/`.

2. **Ratspeak (`org.ratspeak.android`):** from `Ratspeak`, build and sign with the same key:

   ```bash
   bash dashboard/build-css.sh
   bash scripts/release/build-android-natives.sh
   ```

   The script builds Ratspeak's alerts library, then a debug arm64 APK through the Tauri CLI. Configure matching signing keys in both Android projects for release builds.

## Build for iOS

1. **Ratspeak Core:** from `ratspeak-core`, run:

   ```bash
   ios/build-device.sh
   ```

   This builds a signed app with Xcode.

2. **Ratspeak:** from `Ratspeak`, build for the Apple Silicon simulator or run on a device with matching signing:

   ```bash
   bash dashboard/build-css.sh
   cd src-tauri
   cargo tauri ios build --debug --target aarch64-sim -- --locked
   ```

   Use `cargo tauri ios dev` for interactive runs. If a packaged build tries to reach a local dev server, clear shell overrides such as `TAURI_CONFIG` and `TAURI_DEV_HOST`.

For ordinary iOS installs, use the [download page](https://ratspeak.org/download.html#mobile). iOS does not expose general USB serial devices; use Bluetooth LE or an RNode TCP bridge.

## Build rsReticulum \{#build-rsreticulum}

Use a **separate source directory** for the standalone tools:

```bash
mkdir reticulum-v1.6.0-source
cd reticulum-v1.6.0-source
git clone --branch v1.6.0 https://github.com/ratspeak/rsReticulum.git
git clone --branch v1.6.0 https://github.com/ratspeak/rsLXMF.git
cd rsReticulum
cargo build --release --locked
```

These releases require Rust 1.89 or newer. The default build compiles a bundled SQLite, so it also needs a C compiler: Xcode Command Line Tools on macOS, `build-essential` and `pkg-config` on Debian, Ubuntu, and Raspberry Pi OS, or the MSVC build tools on Windows. The git tools use Unix-only APIs, so on Windows build the other tools with `cargo build --release --locked -p rns-tools`.

The tools land in `target/release/`: `rnsd-rs`, `rnstatus-rs`, `rnpath-rs`, `rnid-rs`, `rnprobe-rs`, `rncp-rs`, `rnsh-rs`, `rnodeconf-rs`, `rnx-rs`, `rnir-rs`, and `rnpkg-rs`, plus `rngit-rs`, `git-remote-rns`, and `rngcs-rs` for [git over Reticulum](../developers/rngit.md). The `-rs` suffix distinguishes the executable; it does not select a configuration directory.

Print the starter configuration to inspect it:

```bash
./target/release/rnsd-rs --exampleconfig
```

Choose your configuration and interfaces using [Configuration reference](configuration-reference.md) and [Infrastructure & Ops](../deployment/infrastructure-and-ops.md). Do not redirect the example over an existing configuration. Standalone defaults such as `~/.rsReticulum` are separate from Ratspeak Core's identity-specific network directory.

## Build rsLXMF \{#build-rslxmf}

In that same standalone source directory, `rsLXMF` depends on the sibling `rsReticulum` 1.6.0 checkout:

```bash
cd ../rsLXMF
cargo build --release --locked
./target/release/lxmd-rs --exampleconfig
```

The daemon is `target/release/lxmd-rs`; `lxmd-rs --version` prints `lxmd-rs 1.6.0 (LXMF 1.3.2, Reticulum 1.6.2)`. Configure its LXMF directory and its Reticulum directory separately; see [Infrastructure & Ops](../deployment/infrastructure-and-ops.md). It can attach to a running shared Reticulum instance, or own an in-process runtime. Distinct directories alone do not avoid conflicts over shared-instance names, ports, or radio devices.

## Mobile and the protocol repos

Mobile builds embed `rsReticulum` and `rsLXMF` inside Ratspeak Core's native host library (`ratspeak-host-android` and `ratspeak-host-ios`); they do not require separate `rnsd-rs` or `lxmd-rs` installations. For protocol development, edit the matching sibling checkout and rebuild Ratspeak Core for that target.

## Ratspeak Handheld

T-Deck Plus, T-Pager, Cardputer Adv, and M9 use the unified `ratspeak-handheld` repository. Follow its [firmware build procedure](../hardware/flashing-firmware.md#build-from-source) for the selected release and board. Handheld 2.4.0 has an M9 Standalone image only; Launcher and RNode instructions apply to the other supported boards.

Normal firmware builds use the included Rust archives and do not need the six-repo desktop layout. `tools/release_identity.json` records the firmware source identity. Keep firmware components from the same build and validate the package before flashing. The earlier `rsDeck`, `rsPager`, and `rsCardputer` repositories describe historical releases.

## Common build problems

- **Cargo cannot find a sibling crate.** Check the six-directory layout and the pinned commits in `release/dependency-set.json`. Disabling voice does not make a missing `rsLXST` path valid.
- **Windows or Linux `cargo tauri dev` fails to find the host sidecar.** Run `bash src-tauri/scripts/build-host-sidecar.sh --debug` from the `ratspeak-core` root first.
- **`cargo tauri` is missing or rejects an option.** Check `cargo tauri --version`; this release uses `2.12.4`. Cargo flags such as `--locked` and `--no-default-features` go after the `--` separator.
- **Linux fails while linking native libraries.** Install the matching development packages, including WebKitGTK 4.1, ALSA, udev, PC/SC, and D-Bus.
- **Windows fails while compiling native code.** Check the C++ workload and the MSVC Rust target in the build terminal.
- **Android builds succeed, but Ratspeak cannot connect to Ratspeak Core.** Verify both `org.ratspeak.core` and `org.ratspeak.android` were signed with the exact same key.
- **Android cannot find or selects the wrong NDK.** Check `ANDROID_HOME`, `ANDROID_NDK_HOME`, Java 17, and NDK `27.0.12077973` in the build log.
- **iOS signing fails.** Check the Apple team, bundle identifiers, provisioning profiles, App Group, and multicast entitlement together. Use a simulator build to separate compilation errors from device provisioning.
