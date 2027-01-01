---
title: Apple TV guide
description: Add and switch Clash profiles, pick a mode and a node, connect, check Connections, and make sure a new setting has kicked in on Apple TV.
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
  description: Add a profile, pick a mode and node with the remote, connect, and make sure a new setting has kicked in.
  inLanguage: en-US
  step:
    - "@type": HowToStep
      position: 1
      name: Add a profile
      text: Enter a Profile URL that starts with http or https, or restore profiles from an iPhone, iPad, or Mac through iCloud.
    - "@type": HowToStep
      position: 2
      name: Choose a mode and node
      text: Pick an outbound mode in the Using section on Home, then choose a node on the node screen.
    - "@type": HowToStep
      position: 3
      name: Connect
      text: Go back to Home and press START.
    - "@type": HowToStep
      position: 4
      name: Inspect Connections
      text: Use Connections to see which connections are proxied, direct, or rejected.
---

# Apple TV guide

Everything for Apple TV: adding a profile, picking a node with the remote, and
watching live connections.

<nav class="everyday-task-grid" aria-label="Apple TV guide topics">
  <a href="#manage-profiles"><strong>Manage profiles</strong><span>Add by URL, restore from iCloud, and update</span></a>
  <a href="#choose-an-outbound-mode"><strong>Choose an outbound mode</strong><span>Rule, Global, and Direct</span></a>
  <a href="#choose-a-node"><strong>Choose a node</strong><span>Pick one with the remote</span></a>
  <a href="#connect-the-tunnel"><strong>Start and stop</strong><span>One button on Home</span></a>
  <a href="#inspect-active-connections"><strong>Inspect active connections</strong><span>Proxied, direct, and rejected</span></a>
  <a href="#confirm-a-setting"><strong>Confirm a setting</strong><span>Make it apply right away</span></a>
</nav>

## Manage profiles

In the **Using** section on Home, select the current profile name to open your
profile list. There are two ways to add one:

- **Add profile**: enter a Profile URL that starts with http or https. Type it
  with the remote, or wait for the keyboard prompt on your iPhone and type or
  paste it there.
- **Restore from iCloud**: use the profiles you already have on an iPhone, iPad,
  or Mac. On that device, open **Backup & Restore** in Clash and turn on
  **Sync Profiles to Apple TV**; Apple TV needs to be signed in to iCloud. If
  more than one device is syncing, pick which one to restore from. Restored
  profiles stay up to date with that device, and Apple TV never changes anything
  on it. Profiles that rely on local resource files are skipped. You'll also
  find this option on the welcome screen before you've added anything.

Apple TV can't import configuration files, pasted YAML, or QR codes, and can't
create a blank profile. It's a URL or iCloud, nothing else.

Apple TV doesn't support modules, and modules you turn on in Clash on an iPhone,
iPad, or Mac don't carry over to it.

Select a profile to open its details. What you can do depends on whether it's
in use:

- The profile in use shows **In use** and has **Script**, **Rules**,
  **Update now**, **Auto update**, **Edit**, and **Remove**.
- A profile that isn't in use has no **Update now**, but adds
  **Use this profile**.
- A profile restored from iCloud has **Script**, **Rules**, and **Auto update**
  if it was first added by URL. One that was pasted or imported from a file
  doesn't have them.

What each one does:

- **Edit** changes the name and URL. Save a new URL for the profile in use
  and Clash downloads from it right away; other profiles download from it the
  next time they're used. Whatever came from the old URL is no longer used.
- **Rules** picks Default Rules, Lazy Rules, or Profile's own rules. The first
  two take only the nodes from this URL; Profile's own rules runs the whole
  configuration as written. If the URL serves a sing-box configuration, pick one
  of the first two; with Profile's own rules, the profile has no nodes. The
  profile in use is downloaded again right away; other profiles pick up the
  change the next time they're used.
- **Script** takes the URL of an override script, which reworks the profile
  every time it's updated. Leave it empty to run the configuration as is.
- **Auto update** is **Manually** or every few hours. Once that time has passed,
  Clash updates the profile when you open the app, and in the background when
  tvOS allows. Think “no sooner than,” not “right on the dot.”

::: tip Keep your profiles to yourself
Anyone who gets your Profile URL may be able to use your servers. When asking
for help online, never post real URLs, usernames, passwords, or keys, and scrub
your logs first.
:::

## Choose an outbound mode

Open **Outbound mode** from the **Using** section on Home:

| Mode | What you get |
|---|---|
| **Rule** | Your configuration decides, connection by connection: proxy, direct, or reject |
| **Global** | Traffic goes through the route selected in the `GLOBAL` policy group |
| **Direct** | No proxy |

The mode with a checkmark is the one you've chosen. While you're connected, the
bottom of the screen also shows **Currently in force**.

If you choose Global while connected and the `GLOBAL` group is set to DIRECT or
REJECT, you'd either skip the proxy entirely or not connect to anything. So
Clash asks first: **Switch to Global Mode?** Choose **Choose Node** to pick a
node for `GLOBAL`, and Clash
switches to Global right away. Or choose **Switch Anyway** or **Cancel**. If `GLOBAL` has
no node or policy group to choose, Clash keeps your current mode and tells you
why.

In Direct mode nothing uses a proxy, so the node screen is empty, and that's
normal. Your policy groups come back when you switch to Rule or Global.

## Choose a node

On Home, select the row with the current node's name, or open **Utilities** → **Nodes**. Use the remote to
move through the policy groups on the left, then pick a node (a proxy server)
from the grid on the right. The node in use has a checkmark.

**Test all** in the header tests the current group, and each node shows its
latest result. If you picked a node by hand in a `url-test` group, choose
**Choose Automatically** to hand the choice back to the group. `load-balance` and `relay`
groups don't let you pick by hand, and the screen tells you why.

In Rule mode, different apps and sites can take different routes, so there's no
single “current node” for all your traffic.

## Start and stop {#connect-the-tunnel}

Go back to Home and press **START**. The first time, tvOS asks to add a VPN
configuration; allow it. Once you're connected, Home shows your status, how
long you've been connected, and live traffic. Press **STOP** in the same spot to
disconnect.

If Clash can't connect, Home shows the reason; press **Retry** to try again. If
the button says **Reinstall VPN Profile**, press it to set up Clash's VPN
configuration again from scratch, then press **START**.

## Inspect active connections

Open **Utilities** → **Connections**. Filter the live list by All, Proxied,
Direct, or Rejected to see what's connected right now, where it's going, and how
much it's moving.

Select a connection for details: which route it took, which rule it matched,
where it's going and coming from, how much it has sent and received, how long
it's been open, whether it's still live, and more.

On Apple TV, Connections is view-only: you can't close a single connection, and
there's no **Close All**.

## Settings under More

The **More** tab holds Apple TV's settings and info:

- **Connect automatically**: Apple TV connects as soon as it's on and online,
  without opening Clash first. **STOP** doesn't turn this off; it just
  disconnects until you press **START** again.
- **IP Stack**: choose how Clash looks up IPs and whether it uses IPv6. Clash
  reconnects when you change it.
- **DNS**: the DNS servers in your configuration (view only).
- **User-Agent**: the name Clash gives when downloading profiles: Clash
  (default), FlClash, or Clash Verge. Some Profile URLs send back a different
  format depending on it, so keep Clash unless yours works better with another.
- **Share on this network**: lets other devices on the same network use this
  Apple TV as an HTTP / SOCKS5 proxy while it's connected. Turn on **Let devices
  on your network use your profile's ports** to use the port, username, and
  password from your configuration. Or, under **Share with a username and
  password**, enter your own and press **Start sharing**.
- **External Controller**: **Use Configuration** or **Local Network**. With
  Local Network, [clash-cli](/guide/clash-cli) on a Mac can control this Apple TV
  over your local network. The screen shows the address, secret, and certificate
  fingerprint, and can create a new secret or certificate. Changes kick in after
  you stop and start again.
- **Speed Unit**: bits (Mbps) or bytes (MB/s) for the speed on Home.
- **Diagnostics**: connection state, memory, what's loaded, and the latest
  problem. Its **Providers** row shows how your proxy and rule providers are
  doing.
- **Logs**: view them on the TV only. Apple TV can't send files, so logs can't
  be exported.
- **Geo data**: the GeoIP and GeoSite data in use.
- **Version**: the app version and build, with the core version below.

## Confirm a setting

Check these in order:

1. The profile's details show **In use**.
2. Outbound mode has a checkmark on the mode you want.
3. The node you want has a checkmark in its policy group.
4. Have the app open a **new connection**, then check in Connections whether
   it's Proxied, Direct, or Rejected.

Reloading or replaying something may keep you on an old connection. Apple TV
can't close single connections, so to drop all the old ones, press **STOP**,
then **START**.

Apple TV doesn't have an External IP card for now. In Rule mode, one IP lookup
couldn't speak for all your traffic anyway.

## What happens to existing connections?

- **Switch profiles:** Clash disconnects, then reconnects with the new profile.
  Every connection drops for a moment.
- **Switch a mode or node:** existing connections aren't closed. They stay on
  their old route, and new connections use the new mode or node.
- **Stop and start again:** every connection closes, and everything that
  reconnects uses your current settings.

Mid-show, mid-call, or mid-game? Hold off on switching profiles or restarting.
To check a new setting, have the app open a new connection, then see whether
Connections lists it as Proxied, Direct, or Rejected.
