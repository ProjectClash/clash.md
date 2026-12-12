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
        text: Rule applies the active profile to each connection, Global sends traffic to the global policy group, and Direct connects without a proxy.
    - "@type": Question
      name: Why doesn't my route change right after I switch modes or nodes?
      acceptedAnswer:
        "@type": Answer
        text: Connections that are already open don't move to the new route. They use the new mode or node only after they end or reconnect.
    - "@type": Question
      name: How can I check that a new Clash setting is in use?
      acceptedAnswer:
        "@type": Answer
        text: Check the active profile, outbound mode, and selected node. Then make sure the app opens a new connection, and check that connection's matched rule and proxy chain in Connections.
---

# Everyday use

Buttons sit in different places on each device, but the question is always the
same: which profile, mode, and route am I using right now? Learn the four basics
below, then open the guide for your device for step-by-step instructions.

## Complete guides by device

<nav class="guide-platform-grid" aria-label="Complete usage guides by device">
  <a href="/guide/ios"><strong>iOS</strong><span>Complete iPhone and iPad guide</span></a>
  <a href="/guide/macos"><strong>macOS</strong><span>Complete Mac guide</span></a>
  <a href="/guide/tvos"><strong>tvOS</strong><span>Complete Apple TV guide</span></a>
</nav>

## Four things to know {#the-four-layers-to-understand}

<nav class="everyday-task-grid" aria-label="Four things to know about everyday Clash use">
  <a href="#a-profile-defines-what-is-available"><strong>Profile</strong><span>Nodes, policy groups, rules, and DNS</span></a>
  <a href="#mode-decides-how-to-route"><strong>Outbound mode</strong><span>Rule, Global, and Direct</span></a>
  <a href="#policy-groups-and-nodes-choose-the-route"><strong>Policy groups and nodes</strong><span>From a matched rule to the actual server</span></a>
  <a href="#connections-shows-the-real-result"><strong>Connections</strong><span>See where each connection actually went</span></a>
</nav>

### A profile defines what is available

A profile is a complete configuration. It can contain nodes (proxy servers),
policy groups, rules, DNS, and your own settings. Switching profiles swaps that
whole set, not just one node.

### Mode decides how to route

| Mode | What it does |
|---|---|
| **Rule** | Your active profile decides whether each connection goes direct, uses a proxy, or is rejected |
| **Global** | Sends traffic through the `GLOBAL` policy group and the route selected in it |
| **Direct** | Connects without a proxy |

Most people use Rule day to day. Different connections can go through different
policy groups, so there's no single “current node” for all your traffic. In
Direct mode nothing uses a proxy, so an empty node screen is normal.

Outbound mode and the tunnel are two different things: Rule, Global, and Direct decide where traffic goes, while Apple's NE Packet Tunnel is what brings your traffic into Clash in the first place.
So even `DIRECT` traffic can still pass through Clash Core; it just doesn't use a proxy. See [TUN mode and per-app proxying](/guide/config/inbound#per-app-proxy).

### Policy groups and nodes choose the route

Rules can send different connections to different policy groups, and each policy
group then picks the node for that traffic. A latency test shows how quickly each
node responds on your current network, but lower latency doesn't guarantee
faster speeds on every network or at every time of day.

Automatic groups test their nodes, as set up in your profile, and pick one
themselves. Manual groups use whichever node you picked.

### Connections shows the real result

Connections lists live traffic going through the tunnel: where each connection
is headed, which rule it matched, where Clash sent it and through which proxy
chain, and how much data it has moved. In Rule mode, this tells you more than a
single “what's my IP” check when you want to know which route one specific
connection is really taking.

## Confirm a new setting

Tapping the button isn't proof. Check each step, from what the screen shows to
what your traffic actually does:

1. **Check the profile:** the profile you want is active, and its name shows on Home.
2. **Check the mode:** Outbound Mode is set to the mode you want.
3. **Check the node:** the node you want is selected, or shows **In use**, in its
   policy group.
4. **Make a fresh connection:** just refreshing a page can reuse an existing
   HTTP/2, HTTP/3, or QUIC connection that's still on the old route.
5. **Check Connections:** look at the new connection's matched rule, outbound,
   and proxy chain.

The External IP card on iPhone, iPad, and Mac only shows where that one IP lookup
went out. In Rule mode, other traffic may go out a different way, so it can't
speak for all your traffic. Apple TV doesn't have this card for now.
Starting with version 1.0.19 of Clash for iOS, iPadOS, and macOS, tap or click
the card in Rule mode to see the exit for each route.

## What happens to existing connections?

**Connections that are already open don't move to the new route.** They usually
stay on the rule and route they started with until they finish, get closed, or
reconnect. On top of that, Clash handles each change like this:

| Action | Existing connections | When they use the new setting |
|---|---|---|
| Switch profiles on iPhone, iPad, or Mac | Usually closed | Once each app opens a new connection through the new profile |
| Switch profiles on Apple TV | The tunnel disconnects, interrupting every connection | The new tunnel uses the selected profile |
| Switch between Rule, Global, and Direct on iPhone, iPad, or Mac | Closed once if **Close connections on node or mode switch** is on (the default); if it's off, they stay on their old route | Once each app opens a new connection in the new mode |
| Change a node manually on iPhone, iPad, or Mac | With that setting on, only connections using the changed group are closed | Once each app opens a new connection through the new node |
| Switch a mode or node on Apple TV | Stay on their old route | After they end or reconnect |
| Stop and reconnect the tunnel | All interrupted | New connections in the new tunnel use current settings |

The system can keep showing VPN Connected while a download, video, WebSocket,
game, or call quietly reconnects underneath. Likewise, Clash can show your new
mode while a long-running connection is still on its old route.

### UDP, QUIC, and DNS

UDP and QUIC traffic often keeps using an existing session until it times out,
closes, or starts over. DNS can also reuse an open DoH, DoT, or DoQ connection,
so a new DNS lookup isn't always a new DNS connection. That's why this traffic
can switch to a new route later than the screen suggests.

### Need traffic to use the new setting now?

- On iPhone, iPad, and Mac, close the old connection in Connections (or use
  **Close All**), then have the app connect again.
- On Apple TV, Connections is view-only. To drop every old connection, stop the
  tunnel and start it again.
- Try not to switch profiles or restart the tunnel in the middle of an important
  download, call, game, or video.

For exact controls and platform limitations, continue with the
[iPhone and iPad](/guide/ios), [Mac](/guide/macos), or
[Apple TV](/guide/tvos) guide.
