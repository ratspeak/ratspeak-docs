---
sidebar_label: Voice & calls
description: Record LXMF voice messages and place experimental peer-to-peer voice calls over rsLXST.
---

# Voice messages and calls

Ratspeak supports two distinct audio workflows:

- **Voice messages:** Recorded clips sent as ordinary LXMF messages — they work over slow links and support **Offline Inbox** delivery.
- **Voice calls (experimental):** Live one-to-one audio over [rsLXST](../developers/rslxst.md) using an active Reticulum link.

## Voice messages

1. Open a conversation with an empty text box and no selected attachment, then tap the **microphone** button.
2. Grant microphone permission if prompted. Record your message (you can pause and resume).
3. Tap **Finish** to review: play back, discard, or send.

Ratspeak picks standard audio (up to **5 minutes**) or compact audio (up to **15 seconds**) based on what the recipient announced. Keep clips short on LoRa links.

:::note[Drafts & recording limits]
Finish or discard a recording before switching conversations or leaving the app — unsent recordings are not saved as drafts. Recording is disabled while a live voice call is active.
:::

## Voice calls (experimental)

Ratspeak provides the call UI while the host in **Ratspeak Core** runs `rsLXST` (on Android, iPhone, and iPad, Ratspeak supplies microphone and speaker audio). When **Ratspeak Core** is off, Ratspeak shows **Turn on Ratspeak Core to call**.

Live calls require a working Reticulum path between both devices at the same time. Calls do not fall back to Offline Inbox.

### Placing and receiving calls

- **Place a call:** Open a conversation, contact, or peer and select **Call**. Wait for **In call** — **Calling** or **Ringing** means the audio link is not established yet. Select **Hang up** to end or cancel.
- **Receive a call:** Incoming calls open the call strip (or incoming-call sheet on mobile). Choose **Answer** or **Reject**.
- **Call alerts:** Enable **Settings → Notifications → Hide callers** to hide caller details on incoming call alerts. On Android, if **Settings → Notifications** shows **Show calls on the lock screen**, choose **Allow** so calls ring over the lock screen.

### Who can ring you

By default, incoming calls are accepted only from:

1. **Saved contacts**, or
2. **Recognized direct peers** (recent zero-hop announce or cached zero-hop path).

Other non-contacts are rejected automatically. If you expect a routed call across the internet or multiple hops, save the caller as a contact first.

Blocked contacts and identities on the network blackhole list cannot ring you. Ten policy-rejected calls from an unknown non-contact within the rejection window trigger automatic network blocking; clear accidental drops via [Ratspeak Core → Activity](../ratspeak-core/activity.md) (**Review → Clear network drops**).

### Audio controls & Hold to talk

- **Mute** stops microphone transmission; mobile builds also offer a speakerphone toggle. Desktop input/output devices follow your OS default audio settings.
- On constrained links, Ratspeak automatically switches to **Hold to talk** (hold while speaking, release to listen; each burst is capped at **10 seconds**). On very slow or unstable LoRa links, short voice messages are usually more reliable.

### Quick checklist if a call won't connect

- **Ratspeak Core is off:** Start **Ratspeak Core** first. Ratspeak shows **Turn on Ratspeak Core to call** until the host is running.
- **No Call button:** Ensure you are running a standard release build with `lxst-voice` enabled and no other call is active.
- **Calls from a friend never ring:** Save each other as contacts first so routed calls pass the call policy.
- **No audio after connecting:** Verify OS microphone permissions and default audio device; see [Voice call troubleshooting](../reference/troubleshooting.md#voice-calls-and-audio).

### Current limits

Voice calls are one-to-one only — there are no group calls, no Offline Inbox fallback for missed calls, and no automatic voicemail. Builds that include `rsLXST` voice are subject to the non-commercial LXST license; see [Licenses](../reference/licenses.md).

## Next steps

- Learn how voice transport works in [rsLXST](../developers/rslxst.md).
- Check [Troubleshooting](../reference/troubleshooting.md#voice-calls-and-audio) for OS microphone and PulseAudio/PipeWire tips.
