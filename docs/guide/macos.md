---
title: Mac guide
description: Add and switch Clash profiles, choose modes and routes, use the menu bar, check Connections, and make sure a new setting has taken effect on Mac.
keywords:
  - Clash Mac guide
  - Clash macOS Profile
  - choose Clash Mac node
  - Clash menu bar
  - Clash Connections
pageClass: clash-device-guide-page
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: How to use Clash on Mac
  description: Add a profile, choose a mode and route, connect, check active connections, and make sure a setting is in use.
  inLanguage: en-US
  step:
    - "@type": HowToStep
      position: 1
      name: Add a profile
      text: Add one from a Profile URL, a configuration file, pasted text, or a QR image.
    - "@type": HowToStep
      position: 2
      name: Choose a mode and route
      text: Choose an outbound mode on Home, then select a route inside its policy group.
    - "@type": HowToStep
      position: 3
      name: Connect
      text: Connect from the main window or menu bar.
    - "@type": HowToStep
      position: 4
      name: Inspect Connections
      text: Check the matched rule, outbound, and proxy chain used by a new connection.
---

# Mac guide

Everything for Mac: the main window, the menu bar, managing profiles, and
checking connections.

<nav class="everyday-task-grid" aria-label="Mac guide topics">
  <a href="#manage-profiles"><strong>Manage profiles</strong><span>Add, switch, edit, and export</span></a>
  <a href="#choose-an-outbound-mode"><strong>Choose an outbound mode</strong><span>Rule, Global, and Direct</span></a>
  <a href="#choose-a-route"><strong>Choose a route</strong><span>Policy groups, nodes, and latency</span></a>
  <a href="#connect-and-use-the-menu-bar"><strong>Connect and use the menu bar</strong><span>Main window and quick controls</span></a>
  <a href="#inspect-active-connections"><strong>Inspect active connections</strong><span>Rules, proxy chains, and details</span></a>
  <a href="#confirm-a-setting"><strong>Confirm a setting</strong><span>Test it with a fresh connection</span></a>
</nav>

## Manage profiles

Open **Profiles** from the sidebar to go straight to your configurations.
Below the list are **Modules**, then **Nodes**, **Rules**, and **Overrides**;
click one to open that library, and press ⌘[ to go back. In the **Add Profile**
card, you can paste a Profile URL or configuration text, scan a QR code (even one
in an image), or import a file. The ＋ button in the toolbar opens
**Add Profile**, which walks you through choosing node sources and a rule
scheme, or using the original configuration as is.

Click the circle at the start of a row to switch, or click the row itself to
open its page; the list always shows the active profile and any switch in
progress. Click a row's **⋯** button, or right-click it, to update, copy the
link, edit the source, duplicate, export, move, or delete it. You can also drag
rows to reorder them. The ⟳ button in the toolbar refreshes everything at once:
profiles from their URLs, the links in Nodes, and rule sets.

Open a profile to change any of its settings; changes apply immediately:

- **Name** at the top can be edited in place.
- Below it are the rule scheme, custom rules, override script, and every
  configuration section, such as General Configuration, DNS, Inbounds, Proxy
  Groups, and Route Rules.
- At the bottom are **Edit Source…**, **Check Configuration**, **Save as Rule
  Scheme…**, **Duplicate**, and **Export…**. When a configuration is too large
  to edit, that button becomes **View Source…**, which lets you read the source
  but not change it.

Rules can also live right in the configuration file; even a configuration with
two million rules imports and runs. To manage modules, click the **Modules** row
on the Profiles page; see [Modules and HTTPS decryption](/guide/modules).
Modules are available on Mac starting with version 1.0.15.

Deleted a node source, rule scheme, node you created, override script, policy
group, or rule? You can undo it within 10 seconds, or press ⌘Z.
**iCloud Backup & Restore** in the Data group at the bottom of the Profiles page
backs up and restores your configurations. Turn on
**Sync Profiles to Apple TV** there so Apple TV can restore this Mac's
configurations from iCloud.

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

Open **Proxies**, expand a policy group, and choose a node (a proxy server). The
selected node is highlighted, with a colored bar on its left. Each card also
shows its latency, or that the test failed or timed out.

If a **Node Sources** row appears at the top, click it to tick which node sources
this configuration uses. Click ⓘ on a group header to open
**Policy Group Details**; changes apply at once. Right-click a node to test it,
edit it, copy its YAML, or remove it from this configuration.

The window toolbar has search and a button to collapse groups, and its ＋ adds a
node source or a new node. When connected, use **Test All** to compare response
times on your current network. Lower latency doesn't guarantee faster speeds on
every network.

When a test fails, the node row shows the reason Clash Core reported, such as an
MTU out of range, not just “timed out.”

## Connect and use the menu bar

Connect from Home. The first time, macOS asks to add a VPN configuration; allow
it. Home then shows whether you're connected, for how long, and your live
traffic.

From the menu bar you can connect, disconnect, switch modes, and choose nodes
without opening the main window; even groups with many nodes show all of them.
If a node or mode switch fails, or the connection can't start, you'll get a
notice even with the main window closed. To check profiles, rules, DNS, logs, or
connection details, click **Open Clash** at the top of the menu to go back to
the main window.

To have Clash open when you log in, choose **Settings…** (⌘,), which opens
**More**. Then go to **App Settings › Client Settings** and, under **General**,
turn on **Launch Clash at login**. If macOS asks for approval, allow it in
System Settings › General › Login Items.

## Inspect active connections

In the sidebar, open **Connection** → **Activity**. The tabs at the top switch
between **Connections**, **Requests**, and **Logs**. Every row in Connections
and Requests shows its time, rule, and route. Pause Requests to stop new rows
from coming in while you read. The connection list shows where each connection
is headed, which rule it matched, where Clash sent it, its proxy chain, and how
much data it has moved. The detail pane adds endpoints, traffic, and other
connection details.

You can search, sort, close one connection, or use **Close All** to close every
active connection. The app that made a connection may simply reconnect on its
own.

## Confirm a setting

Check these in order:

1. The profile you want is the active one in Profiles.
2. Outbound Mode is set to the mode you want.
3. The node you want is selected in the right policy group.
4. Get the app you're testing to open a **new connection**, then check its
   matched rule, outbound, and proxy chain under Activity › Connections.

Just refreshing a page can reuse an existing HTTP/2, HTTP/3, or QUIC connection
that's still on the old route. To be sure, close the old connection in
Connections first, then have the app connect again.

The optional **External IP** card on Home is another clue, but it only shows
where that one lookup went out. In Rule mode, other traffic may go out a
different way.

Starting with version 1.0.19, you can click the card while connected in Rule
mode. The External IP page lists each exit address, the routes that use it, and
the node each route ends up on, plus the region and ISP. When you open it again,
it only looks up nodes it hasn't checked yet; to recheck them all, click Refresh
or press ⌘R.

## What happens to existing connections?

- **Switch profiles:** a successful switch usually closes open connections. Apps
  that still need the network use the new profile when they open new
  connections. The tunnel can stay connected.
- **Switch between Rule, Global, and Direct:** with **Close connections on node
  or mode switch** on (the default), open connections are closed once, and apps
  that still need the network reconnect in the new mode. With it off, existing
  connections stay on their old route and new connections use the new mode
  right away. Updating or editing the configuration later can still close old
  connections.
- **Change a node manually:** with that setting on, only connections using the
  group you changed are closed; connections in other groups aren't touched. With
  it off, old connections stay put.
  The setting is under **More › App Settings › Client Settings**.
- **Stop and reconnect the tunnel:** all connections are interrupted; new ones
  use current settings.

Try not to switch profiles or nodes, or restart the tunnel, in the middle of an
important download, call, or game. To move traffic over right away, use
**Close All** in Connections, then have the app open a new connection.

## Shortcuts and widgets

Shortcuts can start, stop, and toggle the connection, check VPN status, set the
outbound mode, and import a profile. On macOS 14 or later you can also add the
Clash widget, then use **Edit Widget** to choose whether it shows connection
status with a switch, a policy group, or network statistics.

## Use Clash from Terminal

clash-cli comes built into Clash for Mac. From Terminal you can check status,
switch nodes, inspect connections, and see which rule a site will use, and you
can control Clash on your iPhone, iPad, and Apple TV from your Mac. See
[clash-cli](/guide/clash-cli).
