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

Clash runs on your device. You choose the Profile URLs, servers, and network
services it uses. There's no account to sign up for, and your setup lives on
your device.

## On your device

Your profiles, settings, connection history, logs, and diagnostics are
processed on your device. The login details for sharing your proxy on your
local network are kept in the device's Keychain. Profiles are saved in the
app's private storage, protected by Apple's built-in data protection.

The certificate for HTTPS decryption is generated on the device. Its private
key stays in the app's private storage on iPhone and iPad, and in the Keychain
on Mac. Decryption happens only on your device, inside Clash's VPN tunnel.

## Only when you ask {#at-your-direction}

Clash only connects to outside services for features you set up or start, such
as:

- remote-profile, provider, proxy, and DNS servers named by your configuration;
- resource-update sources shown in the app;
- network-quality, STUN, and latency-test endpoints you select on platforms
  that provide those features;
- module links you add, and the scripts and resource files those modules name;
- requests made by scripts in modules you've turned on (what they request is
  up to the module's author);
- your iCloud account when you explicitly use iCloud backup or turn on **Sync
  Profiles to Apple TV**.

Those services see the network details they need to do their job, such as
your IP address. Your data goes straight to the services you chose; it never
passes through us.

## Verifiable by design

The [Clash client](https://github.com/ProjectClash/Clash-Client) and
[Clash Core](https://github.com/ProjectClash/Clash) are both fully open source,
so you don't have to take this page on faith: you can check it against the code
the client and core actually run.

For the legally binding version, read the [Privacy Policy](/privacy).
