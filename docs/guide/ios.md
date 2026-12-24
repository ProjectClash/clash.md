---
title: iPhone and iPad guide
description: Add and switch Clash profiles, pick a mode and a node, connect, check Connections, and make sure a new setting has kicked in on iPhone and iPad.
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
  description: Add a profile, pick a mode and route, connect, and make sure a new setting has kicked in.
  inLanguage: en-US
  step:
    - "@type": HowToStep
      position: 1
      name: Add a profile
      text: Under Add Profile, paste a Profile URL, scan a QR code, or import a file. Or choose Use Custom Nodes to build one from nodes and rules you already have.
    - "@type": HowToStep
      position: 2
      name: Choose a mode and route
      text: Pick a mode on the Outbound Mode card on Home, then tap a node in a policy group under Proxies.
    - "@type": HowToStep
      position: 3
      name: Connect
      text: Go back to Home and tap START. The first time, allow your device to add a VPN configuration.
    - "@type": HowToStep
      position: 4
      name: Inspect Connections
      text: Have the app open a new connection, then check its rule and route under Activity › Connections.
---

# iPhone and iPad guide

Everything for iPhone and iPad: adding profiles, switching routes, checking
connections, and making sure a new setting has actually kicked in.

<nav class="everyday-task-grid" aria-label="iPhone and iPad guide topics">
  <a href="#manage-profiles"><strong>Manage profiles</strong><span>Add, switch, update, and delete</span></a>
  <a href="#choose-an-outbound-mode"><strong>Choose an outbound mode</strong><span>Rule, Global, and Direct</span></a>
  <a href="#choose-a-route"><strong>Choose a route</strong><span>Pick a node, test latency</span></a>
  <a href="#policy-groups"><strong>Manage policy groups</strong><span>Sort, edit, change icons, and delete</span></a>
  <a href="#connect-and-use-quick-controls"><strong>Connect and use quick controls</strong><span>Home, Control Center, and Shortcuts</span></a>
  <a href="#inspect-active-connections"><strong>Inspect active connections</strong><span>Where each connection went</span></a>
  <a href="#confirm-a-setting"><strong>Confirm a setting</strong><span>Make it apply right away</span></a>
</nav>

::: tip Doesn't match your screen?
This page follows version 1.0.22. In 1.0.21 and earlier, tap the profile name at
the top left of Home to reach your profiles, look for Activity and the network
tools under **Utilities**, and find Client Settings in **More › App Settings**.
:::

## Manage profiles

### Open the profile list

- iPhone: tap **Profiles** at the bottom. Your profiles are listed at the top.
- iPad: open **Profiles** in the sidebar. In a narrow Split View window, it works
  like iPhone.

Below the list are **Modules**, **Nodes**, **Rules**, and **Overrides**. Every
item in the last three shows which profile is using it.

To add a profile, tap + at the top right. There are four ways in:

- **Paste Link**: paste the Profile URL from your provider;
- **Scan QR Code**: you can also pick a QR code from Photos;
- **Import File**;
- **Use Custom Nodes**: pick your nodes and rules to build a new profile.

With no profile yet, you can add one right on Home.

Tap a row to switch. The active profile gets a checkmark, and the name on Home
changes to match. You can also tap the profile name on Home to switch there. Touch and hold a row to update it, copy its link, or delete it.

Tap a row's ⓘ to open its configuration page:

- **Name**, at the top of the **Configuration** section, can be edited right
  there. It saves as soon as you tap away.
- **Configuration Override**:
  - **Rule Scheme** lists schemes by where they came from: built-in, your own,
    from Profile URLs, and from files. Tap one to switch. If you change the built-in Lazy Rules or
    Default Rules, Clash saves your version separately, as **Lazy Rules
    (Modified)** for example, and leaves the built-in one alone. Starting with
    1.0.22 (268), the next one you make gets a number, like **Lazy Rules
    (Modified) 2**.
  - **Custom Rules** opens this profile's rules. Tap **Edit** to delete rules or
    drag them into a new order.
  - Under **Override Script**, tap a script to turn it on, and tap it again to
    turn it off.
- Sections such as General Configuration, DNS, Inbounds, Proxy Groups, and Route
  Rules hold every setting in the profile.
- At the bottom are **Edit Source**, **Check Configuration**, **Save as Rule
  Scheme**, **Duplicate Profile**, and **Export**. If a configuration is too
  large to edit, **Edit Source** becomes **View Source**: you can jump around
  its outline, search, and copy, but not change anything.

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

If you switch to Global while connected and the `GLOBAL` group is set to DIRECT
or REJECT, you'd either skip the proxy entirely or not connect to anything. So
Clash asks first: **Switch to Global Mode?** Tap **Choose Node** to pick a node
for `GLOBAL`, or choose **Switch Anyway** or **Cancel**. If `GLOBAL` can't be
used at all, you'll see **Global Mode Unavailable** and the reason why.

### Mode by Network {#mode-by-network}

Direct at home, Rule when you're out? Starting with version 1.0.22, Clash can
follow your network and switch by itself. Open **More › Mode by Network**, turn it
on, and choose Rule, Global, or Direct for each network:

- **Cellular** and **Other Networks** are always there. Any Wi-Fi you haven't
  listed, and any wired network, counts as Other Networks.
- **Your own Wi-Fi**: while you're on it, tap **Add** with its name, or tap
  **Enter Wi-Fi Name**.

While Clash is connected, joining a network switches to that network's mode, and
Home says so, like **Wi-Fi “Home” automatically uses Direct**.

- **Need another mode for now?** Switch on Home as usual. The mode you pick lasts
  until the network changes.
- **Don't want it anymore?** Turn it off, and the mode stays where it is.
- **Says no node is chosen for Global yet?** Tap the line and pick a
  working node for `GLOBAL`. Clash switches to Global right away.
- **Says Clash disconnects on this Wi-Fi?** Change that in **On Demand**.

## Choose a route

Open **Proxies**, find the policy group that handles the traffic you care about,
and tap a node (a proxy server). The node in use has a checkmark. Each node
shows its latency on the right, or that the test failed or timed out.

To choose which sources this profile uses and which nodes to take from each, tap
**⋯ › Node Sources** at the top right.

Once connected, tap **Test All** to see which nodes respond fastest right now.
If you've searched, it tests only the matches. **Jump to Current Node** on a
group header takes you straight to the node in use. Lower latency doesn't always
mean faster speeds; your route and network still have the final say.

Not connected yet? Starting with version 1.0.22, you can still check which nodes
are reachable: tap the latency beside a node. This measures only the trip to the
server, so test again once you're connected. Nodes that show **Connect First**,
such as Hysteria2, TUIC, and WireGuard, need a connection first, and so does
**Test All**.

A node that fails its test gets a red dot. Tap its ⓘ to open **Node Details**,
and under **Latency Test** you'll see exactly why it failed, like an MTU out of
range, not just “timed out.”

iPad works the same way.

## Manage policy groups {#policy-groups}

In **Proxies**, tap **New** beside **Policy Groups** to add a group. Starting
with version 1.0.22, touch and hold a group to:

- **Sort**: drag the ≡ handles, then tap **Done**.
- **Edit**: same as tapping the group's ⓘ. Tap ✓ at the top right to save, or ✕
  to discard your changes.
- **Icon**: pick from the icons in your profile or the system icons, or tap + at
  the top right to add an icon library.
- **Delete**: the group is gone right away. Deleted the wrong one? Tap **Undo**
  within 10 seconds.

Versions before 1.0.22 (268) may ask before sorting or deleting.

**Moving to a new iPhone, iPad, or Mac?** (1.0.22 (269) and later) Your icon libraries
and the icons you chose for policy groups are part of your backup. Restore with
**All data** to get both back; **Profiles only** brings back the group icons but
not the libraries. Older backups don't have them, so back up again after you
update.

**Can't delete it?** Something still uses the group. Clash tells you what; change
that first, then delete.

**Can't find a hidden group?** (1.0.22 (269) and later) In **Proxies**, tap **⋯ › Show
Hidden Groups**. Hidden groups appear with gray names, and you can pick nodes in
them right away. They're put away again when you leave the page. To keep one
showing, touch and hold it and tap **Unhide**. If you don't see this
item, your profile has no hidden groups.

**Edit and Delete are gray?** If the menu says **Taken over by the override
script**, your override script added this group. To change it, edit the script.
You can still change its icon. (1.0.22 (268) and later)

**Says it no longer follows its link?** This profile came from a URL. Once you
change it, it stops updating from that URL so your changes aren't overwritten. To
go back to the version from the URL, turn on **Follow Link Updates** on the
profile's page. If you just deleted a group, tap **Undo** instead.

## Connect and use quick controls

Go back to Home and tap **START**. The first time, your device asks to add a VPN
configuration; allow it. Once you're connected, Home shows your status, how long
you've been connected, and live traffic.

Common actions are also in Control Center and Shortcuts. Set up on-demand rules,
and Clash connects by itself when your conditions are met.

## Inspect active connections

- iPhone: **More** → **Activity**.
- iPad: open **Activity** in the sidebar. In a narrow Split View window, use
  the iPhone path.

The tabs at the top of Activity switch between **Connections**, **Requests**,
and **Logs**. In Connections, you can see at a glance where each connection is
headed, which rule it matched, which route it took, and how much data it has
moved. You can search, sort, open details, close one connection, or tap
**Close All** to close them all. The app may simply reconnect on its own.

## Confirm a setting

Check these in order:

1. The checkmark is on the profile you want, and Home shows its name.
2. Outbound Mode is set to the one you want.
3. The node you want is selected in the right policy group.
4. Have the app open a **new connection**, then check its rule and route under
   Activity › Connections.

Just refreshing a page may keep you on an old connection and the old route. To
be sure, close the old connection in Connections first, then have the app
connect again.

The **External IP** card on Home is a useful hint, but it only shows where that
one lookup went out. In Rule mode, other traffic may go out a different way.

Starting with version 1.0.19, you can tap the card while connected in Rule mode.
The External IP page lists each exit address, the routes that use it, and the
node each route ends up on, plus the region and ISP. Next time you open it, it
only looks up nodes it hasn't checked yet; to recheck them all, tap Refresh or
pull down.

## What happens to existing connections?

- **Switch profiles:** open connections usually close, and each app picks up the
  new profile when it reconnects. The VPN can stay connected the whole time.
- **Switch between Rule, Global, and Direct:** with **Close connections on node
  or mode switch** on (the default), open connections close once, and apps pick
  up the new mode when they reconnect. With it off, existing connections stay on
  the old route, and new connections use the new mode right away.
- **Change a node manually:** with that setting on, only connections through the
  group you changed are closed; other groups aren't touched. With it off, old
  connections are left alone. The setting is under
  **More › Client Settings**.
- **Stop and start again:** every connection closes, and everything that
  reconnects uses your current settings.

Mid-download, mid-call, or mid-game? Hold off on switching profiles or nodes, or
restarting. To make traffic use a new setting right away, tap **Close All** in
Connections, then have the app connect again.
