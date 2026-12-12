---
title: iPhone and iPad guide
description: Add and switch Clash profiles, choose modes and routes, connect, check Connections, and make sure a new setting has taken effect on iPhone and iPad.
keywords:
  - Clash iPhone guide
  - Clash iPad guide
  - add Clash Profile
  - choose Clash node
  - Clash Connections
pageClass: clash-device-guide-page
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: How to use Clash on iPhone and iPad
  description: Add a profile, choose a mode and route, connect, check active connections, and make sure a setting is in use.
  inLanguage: en-US
  step:
    - "@type": HowToStep
      position: 1
      name: Add a profile
      text: Add a configuration from a Profile URL, QR code, or file, or build one from nodes and rules with Create Profile.
    - "@type": HowToStep
      position: 2
      name: Choose a mode and route
      text: Choose an outbound mode on Home, then select a route inside its policy group.
    - "@type": HowToStep
      position: 3
      name: Connect
      text: Connect from Home and allow the system to add a VPN configuration.
    - "@type": HowToStep
      position: 4
      name: Inspect Connections
      text: Check the matched rule, outbound, and proxy chain used by a new connection.
---

# iPhone and iPad guide

Everything for iPhone and iPad: adding your first profile, switching routes,
checking connections, and making sure a setting has kicked in.

<nav class="everyday-task-grid" aria-label="iPhone and iPad guide topics">
  <a href="#manage-profiles"><strong>Manage profiles</strong><span>Add, switch, update, and remove</span></a>
  <a href="#choose-an-outbound-mode"><strong>Choose an outbound mode</strong><span>Rule, Global, and Direct</span></a>
  <a href="#choose-a-route"><strong>Choose a route</strong><span>Policy groups, nodes, and latency</span></a>
  <a href="#connect-and-use-quick-controls"><strong>Connect and use quick controls</strong><span>Home, Control Center, and Shortcuts</span></a>
  <a href="#inspect-active-connections"><strong>Inspect active connections</strong><span>Rules, proxy chains, and live traffic</span></a>
  <a href="#confirm-a-setting"><strong>Confirm a setting</strong><span>Test it with a fresh connection</span></a>
</nav>

## Manage profiles

### Open the profile list

- iPhone: tap the current profile name at the top left of Home to open
  **Profile Center**; your profiles are listed at the top.
- iPad: open **Profiles** from the sidebar. In a narrow Split View window, use
  the iPhone steps instead.

Below the list come **Modules**, **Nodes**, **Rules**, and **Overrides**; each
item in the last three shows which profile uses it. The **Add Profile** card
further down offers three ways to add one: paste a Profile URL into its link
field, **Scan QR Code** (or choose a QR code from Photos), or **Import File**. To
combine nodes and rules you already have into a new configuration, tap ⊕ at the
top right, choose **Create Profile**, then pick nodes and rules.

Tap a row to switch. The active profile shows a checkmark, and Home shows the
new name once the switch is done. Touch and hold a row to update it, copy its
link, or delete it.

Tap a row's ⓘ to open its configuration page:

- **Name**, at the top of the **Configuration** section, can be edited in place;
  it saves when you leave the field.
- **Configuration Override**: **Rule Scheme** lists schemes by where they came
  from: built-in, your own, from Profile URLs, and from files. Tap one to switch.
  **Custom Rules** opens this profile's rules page, where **Edit** lets you
  delete rules or drag them into a new order. Under **Override Script**, tap a
  script to turn it on, and tap it again to turn it off.
- Sections such as General Configuration, DNS, Inbounds, Proxy Groups, and
  Route Rules list every setting in the configuration.
- Further down are **Edit Source**, **Check Configuration**, **Save as Rule
  Scheme**, **Duplicate Profile**, and **Export**. When a configuration is too
  large to edit, **Edit Source** becomes **View Source**: you can jump through
  its outline, search, and copy lines, but not change them.

::: tip Profiles may contain credentials
Profile URLs, configuration files, and backups can contain server credentials.
When asking for help publicly, do not post real URLs, usernames, passwords,
keys, or unredacted logs.
:::

## Choose an outbound mode

Choose from the **Outbound Mode** card on Home:

| Mode | What it does |
|---|---|
| **Rule** | Your active profile decides whether each connection goes direct, uses a proxy, or is rejected |
| **Global** | Sends traffic through the global proxy group and the route selected in it |
| **Direct** | Connects without a proxy |

Most people use Rule day to day. Different connections can go through different
policy groups, so Rule mode has no single “current node” for all your traffic.
In Direct mode nothing uses a proxy, so an empty node screen is normal.

If you switch to Global while connected and the `GLOBAL` group ends up at DIRECT
or REJECT, Clash first asks **Switch to Global Mode?** Choose **Choose Node** to
pick a node for `GLOBAL`, or choose **Switch Anyway** or **Cancel**. If `GLOBAL`
can't be used, Clash shows **Global Mode Unavailable** and explains why.

## Choose a route

Open **Proxies**, find the policy group that handles the traffic, and choose a
node (a proxy server) inside it. The node in use has a checkmark. On the right,
each node shows its latency, or that the test failed or timed out.

If **Node Sources** appears at the top, tap it to choose which node sources this
profile uses and which nodes to take from each. Tap ⓘ beside a policy group to
view and edit it, and use **New Policy Group** at the bottom to add one.

When connected, use **Test All** to compare response times on your current
network; if you've searched, it tests only the matches. **Jump to Current Node**
on a group header scrolls to the node in use. Lower latency helps, but it
doesn't guarantee faster speeds on every network.

If a node's test fails, it shows a red dot. Tap its ⓘ to open **Node Details**;
under **Latency Test** you'll see the reason Clash Core reported, such as an MTU
out of range, not just “timed out.”

iPad works the same way.

## Connect and use quick controls

Go back to Home and connect. The first time, your device asks to add a VPN
configuration; allow it. Home then shows whether you're connected, for how long,
and your live traffic.

You can also run common actions from Control Center and Shortcuts. Whether Clash
connects on its own depends on the on-demand rules you set.

## Inspect active connections

- iPhone: **Utilities** → **This Connection** → **Activity**.
- iPad: open **Activity** from the sidebar. In a narrow Split View window, use
  the iPhone path.

Use the tabs at the top of Activity to switch between **Connections**,
**Requests**, and **Logs**. Connections shows where each connection is headed,
which rule it matched, where Clash sent it, its proxy chain, and how much data it
has moved. You can search, sort, open details, close one connection, or use
**Close All** to close every active connection. The app that made a connection
may simply reconnect on its own.

## Confirm a setting

Check these in order:

1. The checkmark is on the profile you want, and Home shows its name.
2. Outbound Mode is set to the mode you want.
3. The node you want is selected in the right policy group.
4. Get the app you're testing to open a **new connection**, then check its
   matched rule and proxy chain under Activity › Connections.

Just refreshing a page can reuse an existing HTTP/2, HTTP/3, or QUIC connection
that's still on the old route. To be sure, close the old connection in
Connections first, then have the app connect again.

The optional **External IP** card on Home is another clue, but it only shows
where that one lookup went out. In Rule mode, other traffic may go out a
different way.

Starting with version 1.0.19, you can tap the card while connected in Rule mode.
The External IP page lists each exit address, the routes that use it, and the
node each route ends up on, plus the region and ISP. When you open it again, it
only looks up nodes it hasn't checked yet; to recheck them all, tap Refresh or
pull down.

## What happens to existing connections?

- **Switch profiles:** a successful switch usually closes open connections. Apps
  that still need the network use the new profile when they open new
  connections. The tunnel can stay connected.
- **Switch between Rule, Global, and Direct:** with **Close connections on node
  or mode switch** on (the default), open connections are closed once, and apps
  that still need the network reconnect in the new mode. With it off, existing
  connections stay on their old route and new connections use the new mode
  right away.
- **Change a node manually:** with that setting on, only connections using the
  group you changed are closed; connections in other groups aren't touched. With
  it off, old connections stay put.
  The setting is under **More › App Settings › Client Settings**.
- **Stop and reconnect the tunnel:** all connections are interrupted; new ones
  use current settings.

Try not to switch profiles or nodes, or restart the tunnel, in the middle of an
important download, call, or game. To move traffic over right away, use
**Close All** in Connections, then have the app open a new connection.
