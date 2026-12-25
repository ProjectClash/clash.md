---
title: Choosing a UDP Fallback setting
description: When your node can't carry UDP, some web and app traffic skips the proxy and goes out with your own IP. Turn on UDP Fallback and pick one setting to stop it.
keywords:
  - Clash UDP Fallback
  - QUIC leak
  - Reject QUIC
  - IP leak
  - node without UDP
---

# Choosing a UDP Fallback setting

When your node can't carry UDP, some traffic skips the proxy and goes out with your own IP.
Watch out on sites like ChatGPT and Claude: they use QUIC, so they may see your real IP.
Clash's UDP Fallback closes that gap. It's off by default, so you turn it on yourself.

::: info Requirements
Clash on iPhone, iPad, and Mac. Apple TV doesn't have this setting.
:::

## When it leaks

It only leaks when the node you picked can't carry UDP:

- HTTP and HTTPS nodes: never can.
- NaiveProxy nodes: can't unless **UDP over TCP** is turned on.
- Shadowsocks, VMess, Trojan, and similar nodes: can't unless UDP is turned on. Open the node's details and check the UDP row.

When that happens, the QUIC traffic that web pages and apps use goes straight out instead of through the proxy.
In one log we looked at from a real device, more than 80% of the leaked UDP was QUIC on port 443.

Hysteria2, TUIC, and nodes with UDP on don't leak, and UDP Fallback doesn't touch them.

## How to tell

Either of these means you're probably leaking:

- The **External IP** card on the home screen sometimes shows your own address, then shows the right one after you refresh it.
- Your logs have UDP lines that end in `doesn't match any rule using DIRECT`, like this:

```text
[UDP] 192.0.2.10:52814 --> www.example.com:443 doesn't match any rule using DIRECT
```

## Which setting to pick

| Setting | What you get |
|---|---|
| **Reject QUIC** | The one most people want. Web pages switch to the proxy on their own. Calls, FaceTime, and games keep working, but they still show your real IP. |
| Reject QUIC on 443 and 80 | Same as above, and also covers a rarely used port. |
| Reject all UDP that can't use the proxy | UDP that can't use the proxy no longer leaks. But when your node can't carry UDP, calls and games won't connect. |
| Off | The default. Your configuration runs as written. |

## Where to find it

- **iPhone and iPad**: More › Client Settings › UDP Fallback.
- **Mac**: open More in the sidebar (⌘,), then Client Settings › UDP Fallback.
- **Apple TV**: not available.

<figure class="guide-steps">
  <img src="/screenshots/guide/udp-1a-en.webp" alt="Client Settings on the More page" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/udp-1b-en.webp" alt="UDP Fallback in Client Settings, currently Off" width="681" height="940" loading="lazy">
  <span>Tap Client Settings in More</span>
  <span>Tap UDP Fallback</span>
</figure>

Your pick takes effect right away and applies to all your profiles.

<figure class="guide-steps">
  <img src="/screenshots/guide/udp-2a-en.webp" alt="The UDP Fallback page with Reject QUIC checked" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/udp-2b-en.webp" alt="Client Settings, with UDP Fallback showing Reject QUIC" width="681" height="940" loading="lazy">
  <span>Tap Reject QUIC</span>
  <span>It shows Reject QUIC. Done.</span>
</figure>

## The easiest fix

Switch to a node that carries UDP, such as Hysteria2, TUIC, or any node with UDP on, and the leak goes away on its own.
