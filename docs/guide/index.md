---
title: Getting started
description: Add your own Clash or mihomo configuration on iPhone, iPad, Mac, or Apple TV, pick a server, and make your first connection.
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
  description: Add your own Clash or mihomo configuration, pick a route, and tap START to connect.
  inLanguage: en-US
  supply:
    - "@type": HowToSupply
      name: Your own Clash or mihomo configuration, or a Profile URL
  step:
    - "@type": HowToStep
      position: 1
      name: Add a profile
      text: On iPhone, iPad, or Mac, paste a Profile URL or configuration text, scan a QR code, or import a file. On Apple TV, enter a Profile URL.
      url: https://clash.md/guide/#_1-add-a-profile
    - "@type": HowToStep
      position: 2
      name: Choose a route
      text: Open Proxies (Nodes on Apple TV) and tap a route in a policy group.
      url: https://clash.md/guide/#_2-choose-a-route
    - "@type": HowToStep
      position: 3
      name: Connect
      text: Go back to Home and tap START. The first time, your device asks to add a VPN configuration; allow it. On Mac, the button may say Set Up or Activate the first time. Click it and follow the system prompts.
      url: https://clash.md/guide/#_3-connect
---

# Getting started

Clash doesn't come with servers. Bring your own Clash or mihomo configuration,
and you're three steps from connected.

::: tip Keep your profiles to yourself
Anyone who gets your Profile URL, configuration file, or backup may be able to
use your servers. When asking for help online, never post real URLs, usernames,
passwords, or keys, and scrub your logs first.
:::

## Connect in three steps

### 1. Add a profile

- iPhone: with no profile yet, add one right on Home. Later, tap **Profiles** at
  the bottom, then + at the top right.
- iPad and Mac: open **Profiles** in the sidebar, then + at the top
  right.

Paste a Profile URL, scan a QR code, or import a file. Whatever's easiest. On Apple TV, just enter a Profile
URL that starts with http or https.

::: details No Profiles tab on your iPhone?
You're on version 1.0.21 or earlier. Tap the profile name at the top left of Home
and add your profile there.
:::

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-1a-en.webp" alt="iPhone Home before connecting, with Profiles in the middle of the tab bar" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-1b-en.webp" alt="The Profiles page with + open at the top right, showing four ways to add a profile" width="681" height="940" loading="lazy">
  <span>Tap Profiles at the bottom</span>
  <span>Tap + to paste a link, scan, or import</span>
</figure>

### 2. Choose a route

Open **Proxies** (**Nodes** on Apple TV) and tap a route in a policy group.
Lower latency means a quicker response. Automatic groups pick for you, so you can
leave those alone.

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-2a-en.webp" alt="The Proxies card on iPhone Home before connecting" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-2b-en.webp" alt="A policy group on Proxies, with a tap on a route" width="681" height="940" loading="lazy">
  <span>Tap Proxies on Home</span>
  <span>Tap a route in a policy group</span>
</figure>

### 3. Connect

Go back to Home and tap **START**. The first time, your device asks to add a VPN
configuration; allow it. On Mac, the button may say **Set Up** or **Activate**
the first time. Click it and follow the system prompts.

For everyday use, stick with **Rule** mode: what goes through a proxy and what
goes direct is all up to your configuration.

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-3a-en.webp" alt="Home before connecting, with the START button at the top right" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-3b-en.webp" alt="Home once connected: the button reads STOP, with the time connected below" width="681" height="940" loading="lazy">
  <span>Tap START at the top right</span>
  <span>Once connected, it shows STOP and the time connected</span>
</figure>

::: tip Do I need to turn on TUN mode too?
No. Connecting is all it takes. Even with `tun.enable: false` in your
configuration, you stay connected; to stop, disconnect in Clash.
[Learn more](/guide/config/inbound#tun-mode)
:::

::: info Want to write your own configuration?
Start from the [configuration best practices and minimal template](/guide/config/best-practice).
To look up a specific setting, see the [complete configuration reference](/guide/config/).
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
  <p>Switch profiles, nodes, and modes, see where each connection really goes, and make a new setting kick in right away.</p>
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
  <a href="/guide/everyday-use"><strong>Everyday use</strong><span>Switch profiles and nodes, check connections</span></a>
  <a href="/guide/config/best-practice"><strong>Configuration best practices</strong><span>Start from a minimal template</span></a>
  <a href="/guide/config/"><strong>Configuration reference</strong><span>How to write every setting</span></a>
  <a href="/guide/compatibility"><strong>Compatibility</strong><span>Bring your existing configurations and nodes</span></a>
  <a href="/guide/protocols"><strong>Supported protocols</strong><span>Is your node's protocol supported?</span></a>
  <a href="/guide/privacy-model"><strong>Privacy model</strong><span>What stays on your device</span></a>
</nav>
