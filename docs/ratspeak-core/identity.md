---
sidebar_label: Identity & backups
description: Manage identities, 12-word recovery phrases, encryption, the passcode, YubiKey hardware keys, and profile backups in Ratspeak Core.
---

# Identity, security, and backups

Open **Identity** from Ratspeak Core's top-level navigation. It is its own section, separate from **Settings**.

Ratspeak's **Profile** displays your visible name, status, and QR contact card. Creating, switching, locking, backing up, and restoring identities happen in Ratspeak Core.

## Your identity

Your identity is a Reticulum cryptographic keypair. Ratspeak Core derives your **LXMF address** (the 32-character hex address you share with contacts) from it. Software identities are stored inside your data directory:

```text
<data>/.ratspeak/identities/<hash>/
```

- Software keys and their recovery phrases are stored encrypted.
- Desktop hardware-key identities store only metadata; the private key stays on the YubiKey and cannot be exported.

Select an identity under **Identities** to see **Share address** (copies or shares your address as text — your QR contact card lives in Ratspeak's **Profile**) and **Security and backup**. The identity in use also has **Profile → Status** and **Rename**; the others have **Switch to this identity**.

## Names and multiple identities

- **Rename:** Select **Rename** to change your display name.
- **Add identity:** Select **Add identity** and choose **Create identity**, **Import or restore**, or **Add hardware key** (desktop only).
- **Switch identities:** Each identity keeps its own LXMF address, contacts, message history, and Offline Inbox preference. Select **Switch to this identity** to make another identity active. Only one identity is active at a time — inactive identities do not receive live messages in the background, though an Offline Inbox (also called a propagation node) holds messages until you switch back.
- **Remove or delete an identity:** Use **Delete identity** or **Remove identity** on a secondary identity. You cannot delete the first or only identity individually; to wipe everything and start fresh, use **Settings → Storage → Reset everything** (see [Settings](./settings.md#storage)).

## Recovery phrase

New software identities derive from a **12-word BIP-39 recovery phrase**. Write the words down in order and keep them offline.

:::warning[Recovery phrase scope]
A recovery phrase restores **your identity and LXMF address only — not your message history, contacts, or app settings**. Anyone with those 12 words can impersonate your identity on the network, and can open a copy of your data folder.
:::

- **View again:** Switch to the identity, then under **Security and backup** choose **Recovery phrase → View** (enter your passcode first if you set one). Hardware-key identities have no stored phrase in the app.
- **Legacy keys:** Identities created before BIP-39 support have no recovery phrase. Back them up with a **Ratspeak backup** (`.rsi`), locked with a PIN you choose.

## Encryption and passcode \{#passcode}

Your messages, attachments, contacts, and identity keys are encrypted on your device. There is nothing to turn on.

You can also set a **passcode**. It locks Ratspeak and Ratspeak Core together, with every identity in them. Without one, anyone using your unlocked device can open Ratspeak.

To set it, open **Settings → Privacy** in Ratspeak Core and choose **Set passcode**. Use at least 6 characters.

- **Face ID, Touch ID, or fingerprint** can unlock Ratspeak where your device supports it. You still need the passcode after the device restarts.
- **Auto-lock** sets how soon it locks when you're away. **Lock now** locks it right away. You stay connected while it's locked, and messages keep arriving.
- **After a restart**, the network connects and messages arrive once you enter the passcode.
- **Wrong passcodes** lead to longer and longer waits, starting with 10 minutes after the third in a row. Nothing is erased.
- **If you forget it**, choose **Forgot passcode?** and use your recovery phrase or an identity backup, then choose a new passcode. Without either, your data can't be opened.

:::note[If you used a PIN before]
Identity PINs became the passcode in Ratspeak Core 1.0.3. Enter your PIN once after updating, and it becomes the passcode for both apps.
:::

## Hardware keys (desktop)

On desktop, you can back an identity with a **YubiKey 5** (firmware 5.7.0 or newer). Select **Add identity → Add hardware key**, then **Set up a new key** (or **Use an existing key** for one already provisioned). For a new key, choose:

- **Recoverable** — derived from a 12-word recovery phrase you write down.
- **Key only** — no backup; losing the token loses the identity.

Hardware-key PINs are **6–8 characters**. **Auto-lock** on the identity locks it again after 5, 15, or 30 minutes, or 1 hour.

:::caution[YubiKey PIV reset wipes all PIV apps on the token]
Resetting the PIV application removes **all** PIV user keys and certificates on that token — including those used by other software — and restores default PIV credentials. Check what else uses the token before proceeding. (On supported YubiKey 5 tokens, a PIV reset does not touch FIDO/passkey or OTP apps.)
:::

Hardware-key identities are desktop-only and cannot be exported as key files. Hosting an Offline Inbox is unavailable on hardware-key identities (see [Hosting](./hosting.md)). On mobile, restore a **Recoverable** identity with its 12-word recovery phrase. See [Ratkey](../developers/ratkey.md) for technical requirements.

## Backing up and migrating

Under **Security and backup**, select **Export…** to save a **Ratspeak backup** (`.rsi`, PIN-encrypted), a **Reticulum identity file**, or a **Reticulum key as text**. Store exported files and keys offline and encrypted.

| Backup method | Restores | Does not restore |
|---|---|---|
| **12-word recovery phrase** | Recoverable identity and LXMF address | Messages, contacts, settings |
| **Ratspeak backup (`.rsi`, PIN-encrypted)** | Software identity, metadata, and stored phrase | Messages, contacts, settings |
| **Reticulum identity file** | Reticulum identity key | Messages, contacts, settings |
| **Reticulum key as text** | Reticulum identity key | Messages, contacts, settings |
| **Full `.ratspeak` folder backup** | Complete local profile (database, contacts, identities, settings) | Attached hardware key, external daemon configs. On another computer, it opens only with a recovery phrase or `.rsi` backup |

### Move your identity to a new device

1. On the old device, open **Identity → Export… → Ratspeak backup** (`.rsi`) in Ratspeak Core and set a backup PIN — or have your 12-word recovery phrase ready.
2. On the new device, install both Ratspeak Core and Ratspeak, then open **Identity → Add identity → Import or restore** in Ratspeak Core.
3. Choose the matching backup type and finish importing.
4. Confirm the restored **LXMF address** matches the old device before sharing it.

### Back up or move a full desktop profile (including messages)

1. Quit **Ratspeak** completely.
2. Turn off **Ratspeak Core** using **Turn off Ratspeak Core** in **Settings** or from the tray or menu bar. Closing the window alone can leave SQLite WAL files open.
3. Copy the `.ratspeak` folder inside `org.ratspeak.desktop` (or your `RATSPEAK_DATA_DIR` / `--data-dir` path):
   - **macOS:** `~/Library/Application Support/org.ratspeak.desktop`
   - **Windows:** `%APPDATA%\org.ratspeak.desktop`
   - **Linux:** `~/.local/share/org.ratspeak.desktop`
4. Keep a recovery phrase or `.rsi` backup of an identity in that profile. The copy is encrypted, and another computer needs one of them to open it. A profile with only hardware-key identities can't be opened on another computer this way.

Never copy a single identity subdirectory by hand in place of **Import or restore**. See [Where your data lives](../getting-started/install-and-platform-setup.md#where-your-data-lives) for full path details.

:::warning[Upgrading from Ratspeak 1.x is one-way]
Moving a desktop profile from Ratspeak 1.x to Ratspeak 2.0 and Ratspeak Core 1.0 updates it in place and is one-way. Copy `org.ratspeak.desktop` before upgrading, or export via **Ratspeak Core → Identity → Export… → Ratspeak backup**. See [Upgrading from Ratspeak 1.x](../getting-started/upgrading-from-ratspeak-1x.md).
:::

## Next steps

- Configure host options in [Settings](./settings.md) and messenger options in [Ratspeak settings](../using-ratspeak/settings-and-identity.md).
- Read the cryptography model in [Cryptography and protection](../concepts/cryptography-and-protection.md).
