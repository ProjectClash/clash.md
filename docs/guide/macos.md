---
title: Mac guide
description: Add and switch Clash profiles, pick a mode and a node, use the menu bar, check Connections, and make sure a new setting has kicked in on Mac.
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
  description: Add a profile, pick a mode and route, connect, and make sure a new setting has kicked in.
  inLanguage: en-US
  step:
    - "@type": HowToStep
      position: 1
      name: Add a profile
      text: In the Add Profile card, paste a Profile URL or configuration text, scan a QR code, or import a file. Or click + in the toolbar and follow the steps.
    - "@type": HowToStep
      position: 2
      name: Choose a mode and route
      text: Pick a mode on the Outbound Mode card on Home, then choose a node in a policy group under Proxies.
    - "@type": HowToStep
      position: 3
      name: Connect
      text: Connect from Home or the menu bar.
    - "@type": HowToStep
      position: 4
      name: Inspect Connections
      text: Have the app open a new connection, then check its rule and route under Activity › Connections.
---

# Mac guide

Everything for Mac: adding profiles, switching routes, using the menu bar, and
checking connections.

<nav class="everyday-task-grid" aria-label="Mac guide topics">
  <a href="#manage-profiles"><strong>Manage profiles</strong><span>Add, switch, edit, and export</span></a>
  <a href="#choose-an-outbound-mode"><strong>Choose an outbound mode</strong><span>Rule, Global, and Direct</span></a>
  <a href="#choose-a-route"><strong>Choose a route</strong><span>Pick a node, test latency</span></a>
  <a href="#policy-groups"><strong>Manage policy groups</strong><span>Sort, edit, change icons, and delete</span></a>
  <a href="#connect-and-use-the-menu-bar"><strong>Connect and use the menu bar</strong><span>Control it without the main window</span></a>
  <a href="#inspect-active-connections"><strong>Inspect active connections</strong><span>Where each connection went</span></a>
  <a href="#confirm-a-setting"><strong>Confirm a setting</strong><span>Make it apply right away</span></a>
</nav>

::: tip Doesn't match your screen?
This page follows version 1.0.22. In 1.0.21 and earlier, the network tools are
under **Utilities** in the sidebar, and Client Settings is in **More › App
Settings**.
:::

## Manage profiles

Open **Profiles** in the sidebar to see your profiles. Below the list are
**Modules**, then **Nodes**, **Rules**, and **Overrides**. Click one to open it,
and press ⌘[ to go back.

Two ways to add a profile:

- In the **Add Profile** card, paste a Profile URL or configuration text, scan a
  QR code (even one in an image), or import a file.
- Click + in the toolbar, which walks you through
  picking node sources and a rule scheme. Or just use the original
  configuration as is.

Click the circle at the start of a row to switch, or click the row to open its
page. The list always shows which profile is active and how a switch is going.
Click a row's **⋯** button, or right-click it, to update, copy the link, edit
the source, duplicate, export, move, or delete it. You can also drag rows to
reorder them. The ⟳ button in the toolbar updates everything in one go: profiles
from their URLs, the links in Nodes, and rule sets.

Open a profile to change any of its settings. Changes apply right away:

- **Name** at the top can be edited right there.
- Below it are the rule scheme, custom rules, override script, and every section
  of the configuration, such as General Configuration, DNS, Inbounds, Proxy
  Groups, and Route Rules. If you change the built-in Lazy Rules or Default
  Rules, Clash saves your version separately, as **Lazy Rules (Modified)** for
  example. Starting with 1.0.22 (221), the next one you make gets a number.
  A scheme from a URL can be updated even after you change it (1.0.23 (229) and
  later): under **Rules** below the list, Control-click it and choose **Update**. Your
  changes stay. If you and the URL changed the same thing, Clash asks first;
  **Update Anyway** replaces your changes with what the URL has.
- At the bottom are **Edit Source…**, **Check Configuration**, **Save as Rule
  Scheme…**, **Duplicate**, and **Export…**. If a configuration is too large to
  edit, **Edit Source…** becomes **View Source…**: you can read it, but not
  change it.

Rules can live right in the configuration file, too. A configuration with two
million rules still imports and runs just fine. To manage modules, click the
**Modules** row on the Profiles page; see
[Modules and HTTPS decryption](/guide/modules). Modules are available on Mac
starting with version 1.0.15.

Deleted a node source, rule scheme, node you created, override script, policy
group, or rule by mistake? Undo it within 10 seconds, or press ⌘Z. To back up
your profiles, use **iCloud Backup & Restore** in the Data group at the bottom
of the Profiles page. Turn on **Sync Profiles to Apple TV** there, and Apple TV
can restore this Mac's profiles from iCloud.

::: tip Keep your profiles to yourself
Anyone who gets your Profile URL, configuration file, or backup may be able to
use your servers. When asking for help online, never post real URLs, usernames,
passwords, or keys, and scrub your logs first.
:::

## Choose an outbound mode

Pick one on the **Outbound Mode** card on Home:

| Mode | What you get |
|---|---|
| **Rule** | Your configuration decides, connection by connection: proxy, direct, or reject |
| **Global** | Traffic goes through the route selected in the `GLOBAL` policy group |
| **Direct** | No proxy |

Rule is the everyday pick. In Rule mode, different apps and sites can take
different routes, so there's no single “current node” for all your traffic. In
Direct mode the node screen is empty, and that's normal.

If you switch to Global and the `GLOBAL` group is set to DIRECT or REJECT, you'd either skip the proxy entirely or not connect to anything. So
Clash asks first: **Switch to Global Mode?** Choose **Choose Node** to pick a
node for `GLOBAL`, and Clash
switches to Global right away. Or choose **Switch Anyway** or **Cancel**. If `GLOBAL` can't
be used at all, you'll see **Global Mode Unavailable** and the reason why.

## Choose a route

Open **Proxies**, expand a policy group, and choose a node (a proxy server). The
selected node is highlighted, with a colored bar on its left. Each card shows
its latency, or that the test failed or timed out.

To choose which sources this profile uses, click **⋯ › Node Sources** in the
toolbar. Right-click a node to test it, edit it, copy its YAML,
or remove it from this profile.

Search and a button to collapse groups sit in the window toolbar, and its ＋
adds a node source or a new node. Once connected, click **Test All** to see
which nodes respond fastest right now. Lower latency doesn't always mean faster
speeds.

When a test fails, the node card shows a short word such as **Timed out** or
**Refused**. Click ⓘ to open **Node Details** and see exactly why, like an MTU
out of range.

**Can't find a node?** If your configuration has policy groups, only the nodes in
them are listed here (1.0.23 (229) and later). To see one that isn't in any
group, such as a “data left” notice your provider wrote as a node, switch to
Global and look in `GLOBAL`.

## Manage policy groups {#policy-groups}

In **Proxies**, click **New** to add a group. Right-click a group to:

- **Sort**: opens the list of groups; drag them into the order you want.
- **Edit**: same as clicking ⓘ on the group header. Changes apply right away.
- **Icon** (1.0.22 and later): pick from the icons in your profile or the system
  icons, or add an icon library.
- **Delete**: the group is gone right away. Deleted the wrong one? Click **Undo**
  within 10 seconds, or press ⌘Z.

**Moving to a new iPhone, iPad, or Mac?** (1.0.22 (222) and later) Your icon libraries
and the icons you chose for policy groups are part of your backup. Restore with
**All data** to get both back; **Profiles only** brings back the group icons but
not the libraries. Older backups don't have them, so back up again after you
update.

**Can't delete it?** Something still uses the group. Clash tells you what; change
that first, then delete.

**Can't find a hidden group?** (1.0.22 (222) and later) In **Proxies**, click **⋯ › Show
Hidden Groups**. Hidden groups appear with gray names, and you can pick nodes in
them right away. They're put away again when you leave the page. To keep one
showing, right-click it and choose **Unhide**. If you don't see this
item, your profile has no hidden groups.

**Edit and Delete are gray?** If the menu says **Taken over by the override
script**, your override script added this group. To change it, edit the script.
You can still change its icon. (1.0.22 (221) and later)

## Connect and use the menu bar

Connect from Home. The first time, macOS asks to add a VPN configuration; allow
it. Once you're connected, Home shows your status, how long you've been
connected, and live traffic.

You don't need the main window: from the menu bar you can connect, disconnect,
switch modes and profiles, and pick nodes, and even groups with lots of nodes
show all of them. The icon tells you the mode: the cat has a small G in Global
and a D in Direct. If a node or mode switch fails, or Clash can't connect, you'll get a
notice even with the main window closed. To dig into profiles, rules, DNS, logs,
or connection details, click **Open Clash** at the top of the menu.

To have Clash open when you log in, open **More** in the sidebar (⌘,). Go to
**Client Settings** and, under **General**, turn on **Launch Clash at login**. If macOS asks for approval,
allow it in System Settings › General › Login Items.

## Inspect active connections

In the sidebar, open **Connection** → **Activity**. The tabs at the top switch
between **Connections**, **Requests**, and **Logs**, and every row shows its
time, rule, and route. Pause Requests to stop new rows from piling in while you
read. In Connections, you can see at a glance where each connection is headed,
which rule it matched, which route it took, and how much data it has moved. Double-click
a connection to see its endpoints, traffic, and more.

You can search, sort, close one connection, or use **Close All** to close them
all. The app may simply reconnect on its own.

## Confirm a setting

Check these in order:

1. The profile you want is the active one in Profiles.
2. Outbound Mode is set to the one you want.
3. The node you want is selected in the right policy group.
4. Have the app open a **new connection**, then check its rule and route under
   Activity › Connections.

Just refreshing a page may keep you on an old connection and the old route. To
be sure, close the old connection in Connections first, then have the app
connect again.

The **External IP** card on Home is a useful hint, but it only shows where that
one lookup went out. In Rule mode, other traffic may go out a different way.

Starting with version 1.0.19, you can click the card while connected in Rule
mode. The External IP page lists each exit address, the routes that use it, and
the node each route ends up on, plus the region and ISP. Next time you open it,
it only looks up nodes it hasn't checked yet; to recheck them all, click Refresh
or press ⌘R.

Don't want Clash to look up your IP address by itself? Remove the card in
**Customize Home** (1.0.23 (229) and later).

## What happens to existing connections?

- **Switch profiles:** open connections usually close, and each app picks up the
  new profile when it reconnects. The VPN can stay connected the whole time.
- **Switch between Rule, Global, and Direct:** with **Close Old Connections** on (the default), open connections close once, and apps pick
  up the new mode when they reconnect. With it off, existing connections stay on
  the old route, and new connections use the new mode right away. Updating or
  editing the configuration later can still close old connections.
- **Change a node manually:** with that setting on, only connections through the
  group you changed are closed; other groups aren't touched. With it off, old
  connections are left alone. The setting is under
  **More › Client Settings**.
- **Stop and start again:** every connection closes, and everything that
  reconnects uses your current settings.

Mid-download, mid-call, or mid-game? Hold off on switching profiles or nodes, or
restarting. To make traffic use a new setting right away, use **Close All** in
Connections, then have the app connect again.

## Shortcuts and widgets

Shortcuts can start, stop, and toggle the connection, check VPN status, set the
outbound mode, and import a profile. On macOS 14 or later you can also add the
Clash widget, then use **Edit Widget** to choose whether it shows connection
status with a switch, a policy group, network statistics, or the outbound mode.

## Use Clash from Terminal

Clash for Mac comes with clash-cli built in. From Terminal you can check status,
switch nodes, watch connections, and see which rule a site will hit. You can
even control Clash on your iPhone, iPad, and Apple TV from your Mac. See
[clash-cli](/guide/clash-cli).
