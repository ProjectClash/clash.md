---
title: Privacy model
description: "Clash uses a local-first privacy model across Apple platforms: profiles, logs, and diagnostics stay on your device, and Clash only connects out for features you set up or start."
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
  description: What Clash keeps on the device and which external requests are configured or started by the user.
  url: https://clash.md/guide/privacy-model
  inLanguage: en-US
  about:
    - on-device data processing
    - VPN privacy
    - user-directed network requests
---

# Privacy model

Clash runs on your device, with no account to sign up for. You decide which
Profile URLs, servers, and network services it talks to.

## On your device

Your profiles, settings, connection history, logs, and diagnostics are
handled on your device. The login details for sharing your proxy on your local
network live in the device's Keychain. Profiles are saved in the app's private
storage, protected by Apple's built-in data protection.

The certificate for HTTPS decryption is created on your device, and its
private key stays there: in the app's private storage on iPhone and iPad, and
in the Keychain on Mac. Decryption happens only on your device, inside Clash's
VPN tunnel.

## Only when you ask {#at-your-direction}

Clash only reaches out to other services for features you set up or start,
such as:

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

Those services see the network details they need to do their job, such as
your IP address. Your data goes straight to the services you chose and never
passes through us.

## Don't take our word for it {#verifiable-by-design}

The Clash [client](https://github.com/ProjectClash/Clash-Client) and
[core](https://github.com/ProjectClash/Clash) are both fully open source, so
you can check this page against the code they actually run.

The [Privacy Policy](/privacy) is the full, legally binding version.
