---
sidebar_label: Channels
description: Join, read, moderate, and understand the trust model of hub-hosted Channels in Ratspeak.
---

# Channels

Channels are shared text conversations hosted by a hub. Unlike private LXMF chats, Channels work like live rooms where multiple participants talk through one hub node.

:::warning[Hubs can read channel messages]
**The hub operator can read and forward every message sent in a channel.** Private LXMF end-to-end encryption does **not** protect channel messages from the hub or other participants. A private channel's access key restricts joining — it does not make the conversation end-to-end encrypted.
:::

## Private LXMF vs. Channels

### Private LXMF — end-to-end encrypted

```mermaid
flowchart TB
    classDef rsMuted stroke-width:1.25px
    classDef rsSuccess stroke-width:1.5px

    A1["<b>Alice</b> — Encrypts message for Bob"]
    N1["<b>Transport / Offline Inbox</b><br/>Forwards or stores sealed bytes · Cannot read plaintext"]:::rsMuted
    B1["<b>Bob</b> — Decrypts private message"]:::rsSuccess

    A1 -->|"Encrypted for Bob"| N1 -->|"Still sealed"| B1
```

### Channels — hub-readable group room

```mermaid
flowchart TB
    classDef rsWarn stroke-width:1.5px

    A2["<b>Alice</b> — Sends channel message"]
    H2["<b>Channel Hub</b><br/>Reads &amp; forwards room plaintext"]:::rsWarn
    B2["<b>Bob</b>"]
    C2["<b>Carol</b>"]

    A2 -->|"Link to Hub"| H2
    H2 -->|"Link to Bob"| B2
    H2 -->|"Link to Carol"| C2
```

| Property | Private Messages (LXMF) | Channels |
|---|---|---|
| **Encryption** | End-to-end encrypted between sender and recipient | Encrypted on each client-to-hub link; **readable by the hub** |
| **Offline delivery** | Supports Offline Inbox (store-and-forward) and 24-hour retries | Live-only; reconnecting does not fetch missed backlog |
| **Attachments & formatting** | Files, photos, voice memos, Markdown formatting, reactions | Text messages up to the hub's byte limit |
| **Moderation** | Local blocking on your device | Controlled by the hub and channel operators |

## Connect and join

1. Open **Channels**. You need **Ratspeak Core** running with at least one active network connection; if it is off, Ratspeak shows `Turn on Ratspeak Core to chat in channels.` Hubs appear under **Hubs nearby** as they announce, which can take a moment. Pick a discovered hub, a saved hub, or choose **Add a hub by address** to enter a 32-character hub address.
2. Read the **Public channels** notice. On first use, Ratspeak asks you to acknowledge the age requirement and community terms.
3. In **Review hub**, verify the hub address and your nickname, then choose **Connect**. A familiar name alone does not verify who operates a hub.
4. Choose **Join** beside a public channel, or **Join a channel by name** for an unlisted room. Under **Private channel?**, enter an **Access key** if required. Leave **Remember for reconnect** checked to save the key once membership succeeds, or clear it for this session only.
5. Wait until the status reads **Live**, then type and send. On desktop, **Enter** sends and **Shift+Enter** adds a line break.

Only one hub is live at a time. Switching hubs ends your live sessions on the previous hub while keeping local history on your device.

## Messages, people, and moderation

- **Composer limits:** A byte counter appears as you approach the hub's message-size limit (non-ASCII characters use multiple bytes). If the link drops, the header shows reconnecting and the composer disables until **Live** returns.
- **Participants:** Open **People here** to see participants reported by the hub plus people seen locally in the last day (the list can be incomplete).
- **Blocking & reporting:** Use a participant's menu to block them locally on your device, or use a message's **Report** action to draft a report email that you review and send yourself. Independent hub operators control moderation on their own hubs; blocking locally does not delete messages on other devices.

## Leave or reconnect

- **Leave one channel:** Select the channel name at the top and choose **Leave channel**.
- **Disconnect from the hub:** Open the hub menu at the top of the list and choose **Disconnect**.
- **Return later:** Local history remains on your device. Use **Reconnect**, **Rejoin channel**, or **Connect to hub** when ready (you may need a new invitation or access key if the operator changed rules).

## Hosting your own hub

Channel Hub hosting and moderation controls live on desktop in **Ratspeak Core → Hosting → Channel hub**. See [Ratspeak Core hosting](../ratspeak-core/hosting.md) and [Hosting a channel hub](../deployment/hosting-a-channel-hub.md).

## Next steps

- For private end-to-end encrypted chat, see [Messaging and contacts](messaging-and-contacts.md).
- For live audio, see [Voice messages & calls](voice-and-calls.md).
