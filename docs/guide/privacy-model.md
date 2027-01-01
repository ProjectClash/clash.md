---
title: Privacy model
description: "Clash uses a local-first privacy model across Apple platforms: profiles, logs, and diagnostics stay on your device, and this page explains what Clash connects to."
keywords:
  - Clash privacy
  - Apple platform proxy privacy
  - VPN data collection
  - on-device processing
  - NetworkExtension privacy
jsonLd:
  "@context": https://schema.org
  "@type": TechArticle
  headline: Clash's local-first privacy model
  description: What Clash keeps on the device and which external services it connects to.
  url: https://clash.md/guide/privacy-model
  inLanguage: en-US
  about:
    - on-device data processing
    - VPN privacy
    - user-directed network requests
---

# Privacy model

Clash runs on your device, with no account to sign up for. You decide which
Profile URLs and servers it uses.

## On your device

Your profiles, settings, connection history, logs, and diagnostics are
handled on your device. The username and password for **Native
Share** (**Share with a username and password** on Apple TV) live in the device's
Keychain, and if you use iCloud Keychain, they sync to your other devices too. **Profile Port** uses the ones written in your profile, and they're
stored with it. Profiles are saved in the app's private
storage, protected by Apple's built-in data protection.

Clash reads the name of the Wi-Fi network you're on, only to match the rules and
settings you wrote. It stays on your device. On Mac, this takes location access,
because macOS gives the Wi-Fi name only to apps that have it. Clash doesn't read
your location.

The certificate for HTTPS decryption is created on your device, and its
private key stays there: in the app's private storage on iPhone and iPad, and
in the Keychain on Mac. Decryption happens only on your device, inside Clash's
VPN tunnel.

## What Clash connects to {#at-your-direction}

Features you set up or start connect to:

- the remote-profile, provider, proxy, and DNS servers your configuration
  names;
- the update sources shown on the app's **Resources** page;
- network-quality, STUN, and latency-test endpoints you pick, on platforms
  that have those features;
- module links you add, plus the scripts and resource files those modules
  name;
- requests that scripts in your turned-on modules make on their own (what they
  request is up to the module's author);
- your own iCloud account, when you choose to use iCloud backup or turn on
  **Sync Profiles to Apple TV**.

Clash also makes three kinds of connections on its own:

- **Exit IP lookup**: on iPhone, iPad, and Mac, every time you connect or change
  the node or profile, Clash asks ip.sb for your exit IP. If it doesn't answer,
  Clash tries Cloudflare, ipinfo.io, and a few others. To stop this, remove
  the External IP card from Home (1.0.23 and later).
- **Default DNS**: if your configuration names no DNS server, Clash uses doh.pub
  (Tencent) and 223.5.5.5 (Alibaba).
- **Automatic latency tests**: with the built-in Default Rules or Lazy Rules,
  Clash regularly contacts Google's www.gstatic.com through your nodes so it can
  pick one for you.

The [Privacy Policy](/privacy#automatic-connections) lists every service and
what it sees.

All of these services see the network details they need to do their job, such as
your IP address. Your data goes straight to them and never passes through us.

## Don't take our word for it {#verifiable-by-design}

The Clash [client](https://github.com/ProjectClash/Clash-Client) and
[core](https://github.com/ProjectClash/Clash) are both fully open source, so
you can check this page against the code they actually run.

The [Privacy Policy](/privacy) is the full, legally binding version.
