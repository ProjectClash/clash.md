---
title: Apple TV guide
description: Add and switch Clash profiles, choose modes and nodes, connect, check Connections, and make sure a new setting has taken effect on Apple TV.
keywords:
  - Clash Apple TV guide
  - Clash tvOS Profile
  - choose Clash Apple TV node
  - Clash tvOS Connections
pageClass: clash-device-guide-page
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: How to use Clash on Apple TV
  description: Add a profile, choose a mode and node, connect, check active connections, and make sure a setting is in use.
  inLanguage: en-US
  step:
    - "@type": HowToStep
      position: 1
      name: Add a profile
      text: Add a configuration through an HTTP or HTTPS Profile URL, or restore one from iCloud.
    - "@type": HowToStep
      position: 2
      name: Choose a mode and node
      text: Choose an outbound mode from the Using section on Home, then select a route on the node screen.
    - "@type": HowToStep
      position: 3
      name: Connect
      text: Start the tunnel from Home.
    - "@type": HowToStep
      position: 4
      name: Inspect Connections
      text: View proxied, direct, and rejected connections going through the tunnel.
---

# Apple TV guide

Everything for Apple TV: adding a profile, picking a node with the remote, and
watching live connections.

<nav class="everyday-task-grid" aria-label="Apple TV guide topics">
  <a href="#manage-profiles"><strong>Manage profiles</strong><span>Add by URL, restore from iCloud, and update</span></a>
  <a href="#choose-an-outbound-mode"><strong>Choose an outbound mode</strong><span>Rule, Global, and Direct</span></a>
  <a href="#choose-a-node"><strong>Choose a node</strong><span>Policy groups, the remote, and the active route</span></a>
  <a href="#connect-the-tunnel"><strong>Connect the tunnel</strong><span>Start or stop from Home</span></a>
  <a href="#inspect-active-connections"><strong>Inspect active connections</strong><span>Proxied, direct, and rejected</span></a>
  <a href="#confirm-a-setting"><strong>Confirm a setting</strong><span>Test it with a fresh connection</span></a>
</nav>

## Manage profiles

From the `Using` section on Home, select the current profile name to open the
profile list. There are two ways to add one:

- **Add profile**: enter an HTTP or HTTPS Profile URL with the remote, or wait
  for the keyboard prompt on your iPhone and type or paste it there.
- **Restore from iCloud**: bring over configurations shared from an iPhone,
  iPad, or Mac. On that device, open Clash's **Backup & Restore** and turn on
  **Sync Profiles to Apple TV**; Apple TV must be signed in to iCloud. If more
  than one device is sharing, pick the one to restore from first. Restored
  configurations stay in sync with that device, and Apple TV never writes
  anything back. Configurations that rely on local resource files are skipped.
  This option also appears on the welcome screen before you add anything.

Apple TV can't import configuration files, pasted YAML, or QR codes, and can't
create a blank profile. tvOS guarantees apps very little local storage and may
clear files at any time; a saved URL isn't affected.

Apple TV doesn't support modules, and modules turned on in Clash on an iPhone,
iPad, or Mac don't carry over to Apple TV either.

Select a profile to open its details. The actions depend on its state:

- The current profile shows **In use** and offers **Script**, **Rules**,
  **Update now**, **Auto update**, **Edit**, and **Remove**.
- Profiles not in use don't have **Update now**, but they do have
  **Use this profile**.
- A profile restored from iCloud has no URL, so it has no Script, Rules, or Auto
  update.

What each action does:

- **Edit** changes the name and URL. Save a new URL and Clash downloads from it
  right away; content from the old URL is no longer used.
- **Rules** chooses between Default Rules, Lazy Rules, and Profile's own rules.
  The first two take only the nodes from this URL; Profile's own rules runs the
  whole configuration as written. If this is the profile in use, Clash
  downloads it again right away; other profiles pick up the change the next
  time they're used.
- **Script** takes the URL of an override script. Each time the profile is
  downloaded, the script runs after the rules are applied. Leave it empty to run
  the configuration as is.
- **Auto update** is Manual or every few hours. Once that time has passed, Clash
  updates the profile when you open the app, and in the background when tvOS
  allows. The interval means “no sooner than,” not a fixed schedule.

::: tip Profiles may contain credentials
A Profile URL can contain server credentials. When asking for help publicly, do
not post real URLs, usernames, passwords, keys, or unredacted logs.
:::

## Choose an outbound mode

Open Outbound Mode from the `Using` section on Home:

| Mode | What it does |
|---|---|
| **Rule** | Your active profile decides whether each connection goes direct, uses a proxy, or is rejected |
| **Global** | Sends traffic through the global proxy group and the route selected in it |
| **Direct** | Connects without a proxy |

The mode the selection marker moves to is the one in use; the screen also shows
**In force** or **Currently in force**. If you choose Global while connected and
the `GLOBAL` group ends up at DIRECT or REJECT, Clash first asks
**Switch to Global Mode?** Choose **Choose Node** to pick a node for `GLOBAL`,
or choose **Switch Anyway** or **Cancel**. If `GLOBAL` has no node or policy
group to choose, Clash keeps the previous mode and explains why.

In Direct mode nothing uses a proxy, so the node screen doesn't list policy
groups or nodes. They come back when you switch to Rule or Global.

## Choose a node

Select **Node** on Home, or open **Utilities** → **Nodes**. Use the remote to
move through the policy groups on the left, then select a node (a proxy server)
from the grid on the right. The active node shows **In use**.

**Test all** in the header tests the current group, and each node shows its most
recent result. If you picked a node by hand in a `url-test` group, choose
**Unfix** to let the group choose automatically again. `load-balance` and
`relay` groups have no members to pick by hand, and the screen explains why.

In Rule mode, different connections can go through different policy groups, so
there's no single “current node” for all your traffic.

## Connect the tunnel

Go back to Home and start the tunnel. The first time, tvOS asks to add a VPN
configuration; allow it. Home then shows whether you're connected, for how long,
and your live traffic. Stop the tunnel from the same screen when you need to.

If connecting fails, Home offers **Reinstall VPN Profile**, which removes Clash's
VPN configuration from the system and adds it again; then press **START**.

## Inspect active connections

Open **Utilities** → **Connections**. Filter the live list by All, Proxied,
Direct, or Rejected to see traffic going through the tunnel right now.

Select a connection to open its details: proxy chain, rule, destination, source,
network, DNS mode, upload, download, duration, and whether it's still live.

On Apple TV, Connections is view-only: you can't close a single connection, and
there's no **Close All**.

## Settings under More

The **More** tab gathers Apple TV's settings and information:

- **Connect automatically**: Apple TV connects as soon as it's on and online,
  without opening Clash first. **STOP** doesn't turn this off; it only
  disconnects until you press **START** again.
- **IP Stack**: the IP lookup mode and the tunnel's IPv6 level. Clash reconnects
  when you change it.
- **DNS**: the DNS servers in your configuration (view only).
- **User-Agent**: which app Clash identifies as when downloading profiles:
  Clash (default), FlClash, or Clash Verge.
- **Share on this network**: lets other devices on the same network use this
  Apple TV as an HTTP / SOCKS5 proxy, with the port, username, and password
  from your configuration. Available only while connected.
- **External Controller**: **Use Configuration** or **Local Network**. With
  Local Network, [clash-cli](/guide/clash-cli) on a Mac can control this Apple TV
  over the local network; the screen shows the address, secret, and certificate
  fingerprint, and can create a new secret or certificate. Changes take effect
  after you stop and start the connection again.
- **Speed Unit**: bits (Mbps) or bytes (MB/s) for the speed on Home.
- **Diagnostics**: connection state, memory, what's loaded, and the most recent
  problem. Its **Providers** row shows the status of proxy and rule providers.
- **Logs**: view them on the TV only. Apple TV can't send files, so logs can't
  be exported.
- **Geo data**: the GeoIP and GeoSite data in use.
- **Version**: the app version and build, with the core version below.

## Confirm a setting

Check these in order:

1. Profile details show **In use**.
2. Outbound Mode shows **In force** on the mode you want.
3. The node you want shows **In use** in its policy group.
4. Get the app you're testing to open a **new connection**, then use Connections
   to check whether it's Proxied, Direct, or Rejected.

Reloading or replaying content can still reuse an existing connection. Apple TV
can't close connections, so to drop every old connection, stop the tunnel and
start it again.

Apple TV doesn't have an External IP card for now. In Rule mode, one IP lookup
couldn't tell you where all your traffic goes anyway.

## What happens to existing connections?

- **Switch profiles:** Clash disconnects the tunnel, then reconnects with the
  selected profile. All existing connections are interrupted.
- **Switch a mode or node:** Clash doesn't actively close existing connections.
  Old connections stay on their original route; new connections use the new
  mode or node.
- **Stop and reconnect the tunnel:** all connections are interrupted; new ones
  use current settings.

Try not to switch profiles or restart the tunnel during important playback, a
call, or a game. To check a new setting, get the app to open a new connection,
then see whether Connections lists it as Proxied, Direct, or Rejected.
