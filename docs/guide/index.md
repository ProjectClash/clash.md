---
title: Getting started
description: Add your own Clash or mihomo configuration on iPhone, iPad, Mac, or Apple TV, choose a route, and make your first connection.
keywords:
  - Clash guide
  - add Clash profile on iPhone
  - import mihomo YAML
  - Clash node latency test
  - Clash Rule mode
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: How to get started with Clash on Apple platforms
  description: Add your own Clash or mihomo configuration, choose a route, and make your first connection.
  inLanguage: en-US
  supply:
    - "@type": HowToSupply
      name: A working Clash or mihomo configuration, or a Profile URL
  step:
    - "@type": HowToStep
      position: 1
      name: Add a profile
      text: Add a Profile URL or import YAML on iPhone, iPad, or Mac. Enter a Profile URL on Apple TV.
      url: https://clash.md/guide/#_1-add-a-profile
    - "@type": HowToStep
      position: 2
      name: Choose a route
      text: Open a policy group, check latency, and select the route you want.
      url: https://clash.md/guide/#_2-choose-a-route
    - "@type": HowToStep
      position: 3
      name: Connect
      text: Connect from Home; iPhone and iPad also support Control Center and Shortcuts, while Mac supports the menu bar.
      url: https://clash.md/guide/#_3-connect
---

# Getting started

Clash doesn't come with any servers or routes. Bring your own Clash or mihomo
configuration, one you chose and trust, then add it, pick a route, and connect.

::: tip Profiles may contain credentials
Treat configuration files, Profile URLs, and backups as sensitive. When asking
for help publicly, never post real URLs, usernames, passwords, keys, or
unredacted logs.
:::

## Connect in three steps

### 1. Add a profile

On iPhone, tap the profile name at the top left of Home to open
**Profile Center**; on iPad and Mac, open **Profiles** from the sidebar. Then
choose **Add Profile**. On iPhone, iPad, and Mac you can paste a Profile URL,
import a configuration file, paste the configuration text, or scan a QR code.
On Apple TV, enter an HTTP or HTTPS Profile URL.

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-1a-en.webp" alt="iPhone Home before connecting, with the profile name at the top left" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-1b-en.webp" alt="The Add Profile card in Profile Center" width="681" height="940" loading="lazy">
  <span>Tap the profile name on Home</span>
  <span>Paste a link, scan, or import under Add Profile</span>
</figure>

### 2. Choose a route

Open **Proxies** (**Nodes** on Apple TV). Your profile sorts traffic into
policy groups: find the group that handles the traffic you care about, check
latency (lower means a quicker response), and pick a node (a proxy server).
Automatic groups test their nodes and pick one for you, following the health
checks set in your profile.

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-2a-en.webp" alt="The Proxies card on iPhone Home before connecting" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-2b-en.webp" alt="The route in use in a policy group" width="681" height="940" loading="lazy">
  <span>Tap Proxies on Home</span>
  <span>Tap a route in a policy group</span>
</figure>

### 3. Connect

Go back to Home and connect. The first time, your device asks to add a VPN
configuration; allow it. For everyday use, we recommend **Rule** mode: your
profile decides, connection by connection, whether traffic goes direct, goes
through a proxy, or is rejected.

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-3a-en.webp" alt="Home before connecting, with the START button at the top right" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-3b-en.webp" alt="Home once connected: the button reads STOP, with the time connected below" width="681" height="940" loading="lazy">
  <span>Tap START at the top right</span>
  <span>Once connected, it shows STOP and the time connected</span>
</figure>

::: tip Do I need a separate TUN mode?
No. Clash already captures traffic through Apple's NetworkExtension (NE) Packet Tunnel, so there's no separate desktop-style TUN mode to turn on after you connect.
In the current NE mode, setting `tun.enable: false` won't switch Clash to a proxy-port-only mode.
See [NE, TUN fields, and version scope](/guide/config/inbound#tun-mode).
:::

::: info Need a config to start from?
Start with the [configuration best practices and minimal template](/guide/config/best-practice).
For a specific setting or how platforms differ, see the
[complete configuration reference](/guide/config/).
:::

## Connected. What next?

<section class="guide-next-card" aria-labelledby="everyday-use-title-en">
  <div class="guide-next-card-heading">
    <div>
      <span>Everyday use</span>
      <h3 id="everyday-use-title-en">Go from connected to in control.</h3>
    </div>
    <ClashMascot pose="guide" />
  </div>
  <p>Manage profiles, choose nodes, switch outbound modes, see live connections, and check that a new setting has actually kicked in.</p>
  <a href="/guide/everyday-use">Explore everyday use →</a>
</section>

## Continue with your device

<nav class="guide-platform-grid" aria-label="View usage instructions by device">
  <a href="/guide/ios"><strong>iOS</strong><span>Complete iPhone and iPad guide</span></a>
  <a href="/guide/macos"><strong>macOS</strong><span>Complete Mac guide</span></a>
  <a href="/guide/tvos"><strong>tvOS</strong><span>Complete Apple TV guide</span></a>
</nav>

## Keep exploring

<nav class="config-topic-grid" aria-label="More Clash guides">
  <a href="/guide/everyday-use"><strong>Everyday use</strong><span>Profiles, nodes, modes, and active connections</span></a>
  <a href="/guide/config/best-practice"><strong>Configuration best practices</strong><span>Start with a trusted, minimal configuration</span></a>
  <a href="/guide/config/"><strong>Configuration reference</strong><span>Fields, platform differences, and security boundaries</span></a>
  <a href="/guide/compatibility"><strong>Compatibility</strong><span>Bring existing configurations and nodes</span></a>
  <a href="/guide/protocols"><strong>Supported protocols</strong><span>Every proxy protocol Clash supports</span></a>
  <a href="/guide/privacy-model"><strong>Privacy model</strong><span>Learn what stays on your device</span></a>
</nav>
