---
title: Everyday use
description: Understand Clash profiles, outbound modes, policy groups, nodes, and active connections, and check that a new setting is actually used by new connections.
keywords:
  - Clash everyday use
  - Clash Profile
  - choose Clash node
  - Rule Global Direct
  - Clash active connections
  - Clash setting takes effect
pageClass: clash-everyday-page
jsonLd:
  "@context": https://schema.org
  "@type": FAQPage
  mainEntity:
    - "@type": Question
      name: What is the difference between Rule, Global, and Direct?
      acceptedAnswer:
        "@type": Answer
        text: In Rule mode, your configuration decides whether each connection uses a proxy, goes direct, or is rejected. In Global mode, traffic goes through the route selected in the GLOBAL policy group. Direct mode skips the proxy.
    - "@type": Question
      name: Why doesn't my route change right after I switch modes or nodes?
      acceptedAnswer:
        "@type": Answer
        text: Connections that are already open don't move to the new route. They pick up the new mode or node once they close or reconnect.
    - "@type": Question
      name: How can I check that a new Clash setting is in use?
      acceptedAnswer:
        "@type": Answer
        text: Make sure the profile, outbound mode, and selected node are the ones you want. Then have the app open a new connection, and check its rule and route in Connections.
---

# Everyday use

Whatever device you're on, day to day it comes down to three things: which
profile, which mode, and which route. Here's what each one gets you. For where
to tap, see the guide for your device.

## Complete guides by device

<nav class="guide-platform-grid" aria-label="Complete usage guides by device">
  <a href="/guide/ios"><strong>iOS</strong><span>Complete iPhone and iPad guide</span></a>
  <a href="/guide/macos"><strong>macOS</strong><span>Complete Mac guide</span></a>
  <a href="/guide/tvos"><strong>tvOS</strong><span>Complete Apple TV guide</span></a>
</nav>

## Four things to know {#the-four-layers-to-understand}

<nav class="everyday-task-grid" aria-label="Four things to know about everyday Clash use">
  <a href="#a-profile-defines-what-is-available"><strong>Profile</strong><span>Switch one, switch everything</span></a>
  <a href="#mode-decides-how-to-route"><strong>Outbound mode</strong><span>Rule, Global, and Direct</span></a>
  <a href="#policy-groups-and-nodes-choose-the-route"><strong>Policy groups and nodes</strong><span>Which server handles what</span></a>
  <a href="#connections-shows-the-real-result"><strong>Connections</strong><span>Where each connection actually went</span></a>
</nav>

### Profiles: switch one, switch everything {#a-profile-defines-what-is-available}

A profile holds your nodes (proxy servers), policy groups, rules, DNS, and your
own settings. Switching profiles swaps that whole set, not just one node.

### Outbound mode: proxy or not {#mode-decides-how-to-route}

| Mode | What you get |
|---|---|
| **Rule** | Your configuration decides, connection by connection: proxy, direct, or reject |
| **Global** | Traffic goes through the route selected in the `GLOBAL` policy group |
| **Direct** | No proxy |

Rule is the everyday pick. In Rule mode, different apps and sites can take
different routes, so there's no single “current node” for all your traffic. In
Direct mode the node screen is empty, and that's normal.

Direct skips the proxy, but your traffic may still pass through Clash. Want just
one app to use a proxy? See
[Can I proxy only a specific app?](/guide/config/inbound#per-app-proxy)

### Policy groups and nodes: which server handles what {#policy-groups-and-nodes-choose-the-route}

Rules hand different connections to different policy groups. Pick a node in a
group, and that traffic goes through it. Automatic groups pick for themselves,
so you can leave them alone.

A latency test shows which node responds fastest on the network you're on right
now. Lower latency doesn't mean faster speeds everywhere, all the time.

### Connections: where traffic really goes {#connections-shows-the-real-result}

Connections shows where each connection is headed, which rule it matched, which
route it took, and how much data it has moved. In Rule mode, it's a better way
than an IP check to see whether a particular app is really using a proxy.

## Make sure a new setting has kicked in {#confirm-a-new-setting}

Tapping the button isn't proof. Run down this list:

1. **Profile:** Home shows the profile you want.
2. **Mode:** Outbound Mode is set to the one you want.
3. **Node:** the right policy group has the node you want selected (on Apple
   TV, it shows **In use**).
4. **Open a fresh connection:** just refreshing a page may keep you on the old
   route.
5. **Check Connections:** see which rule and route the new connection used.

The **External IP** card on iPhone, iPad, and Mac only shows where that one
lookup went out. In Rule mode, other traffic may go out a different way.
Starting with version 1.0.19, tap or click the card in Rule mode to see the exit
for each route. Apple TV doesn't have this card for now.

## What happens to existing connections?

**Connections that are already open don't switch routes on their own.** They
keep going the old way until they close or reconnect, then pick up the new
setting. Here's what each change does:

| What you do | Existing connections | When the new setting applies |
|---|---|---|
| Switch profiles on iPhone, iPad, or Mac | Usually closed | As soon as each app reconnects |
| Switch profiles on Apple TV | Clash disconnects and reconnects, so every connection drops | As soon as it reconnects |
| Switch between Rule, Global, and Direct on iPhone, iPad, or Mac | Closed if **Close connections on node or mode switch** is on (the default); with it off, they stay on the old route | As soon as each app reconnects |
| Change a node manually on iPhone, iPad, or Mac | With that setting on, only connections through the changed group are closed | As soon as each app reconnects |
| Switch a mode or node on Apple TV | Not closed; they stay on the old route | Once they close or reconnect |
| Stop and start again | All closed | Everything that reconnects uses current settings |

The VPN can keep showing as connected while a download, video, game, or call
quietly reconnects. And the screen can show your new mode while a long-running
connection is still on the old route.

### Want the new setting to apply right now? {#need-traffic-to-use-the-new-setting-now}

- On iPhone, iPad, and Mac: close the old connection in Connections (or use
  **Close All**), then have the app connect again.
- On Apple TV: you can't close single connections, so press **STOP**, then
  **START**.
- Mid-download, mid-call, mid-game, or mid-show? Hold off on switching profiles
  or restarting, or you may get cut off.

For exact steps, head to the [iPhone and iPad](/guide/ios), [Mac](/guide/macos),
or [Apple TV](/guide/tvos) guide.
