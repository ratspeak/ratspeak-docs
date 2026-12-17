---
sidebar_label: Activity
description: Monitor live host events, filter by area, adjust detail level, inspect stamp work, and protect identities in Ratspeak Core.
---

# Activity

Open **Activity** in Ratspeak Core to watch a live stream of what the host is doing.

Activity is on by default on desktop and Android. It is **off** by default on iPhone and iPad to stay within the iOS `NEPacketTunnelProvider` memory limit (see [iPhone and iPad](./iphone-and-ipad.md)).

## Status and controls

The status pill at the top shows the current stream state: **Off**, **Paused**, **Live**, or **High detail · 10 min**.

Use the toolbar controls to inspect or pause the stream:

- **Search activity** — filter displayed events by text.
- **Detail** — switch between **Normal** and **High** (**High detail · 10 min**). **High** detail is not available on iOS.
- **Pause** — pause incoming entries while you read the stream.
- **More** (`⋯`) — choose **Clear events** to empty the list, or **Turn off Activity** to stop collecting and clear the events.

## Filter by area

Narrow the stream with **Areas**:

- **All**
- **Network**
- **Connections**
- **Links**
- **Messages**
- **Channels**
- **Calls**
- **Apps**
- **Ratspeak**
- **Problems**

## Stamp work

Proof-of-work stamp activity appears under the subject `Stamp`, covering both `lxmf.stamp` and `rns.stamp`. See [How stamps work](../concepts/stamps-ingress-and-blackholes.md#how-stamps-work) for background.

## Jump from Ratspeak

Open a message's **Delivery details** in Ratspeak (from the message menu, or by tapping its delivery mark), then choose **Open in Ratspeak Core** to jump to that message in Activity.

## Privacy

**Settings → Privacy → Protect Activity identities** is on by default and protects identities shown in Activity. See [Settings](./settings.md#privacy).

## Next steps

- Check connections and radios in [Network](./network.md).
- Adjust logging and privacy options in [Settings](./settings.md).
- Review common issues in [Troubleshooting](../reference/troubleshooting.md).
