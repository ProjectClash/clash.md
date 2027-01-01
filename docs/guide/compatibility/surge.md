---
title: Is Clash compatible with Surge?
description: How to move Surge profiles, Snell, Shadowsocks, Trojan, WireGuard nodes and routing policies to Clash for iOS.
head:
  - - link
    - rel: canonical
      href: https://clash.md/guide/compatibility/surge
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/surge
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How do I move a Surge profile to Clash?","acceptedAnswer":{"@type":"Answer","text":"The easiest route is a subscription URL from your provider that serves the mihomo format. Otherwise, add your nodes to Clash again using the settings in your Surge profile, and set up your policy groups and rules in Clash. Surge modules install into Clash Modules from a pasted link."}},{"@type":"Question","name":"Does Clash support Surge Snell nodes?","acceptedAnswer":{"@type":"Answer","text":"Yes. Snell nodes can come in with a mihomo-format subscription URL or configuration file, or you can add them by hand in the node editor."}}]}'
---

# Is Clash compatible with Surge?

**Nodes both apps support keep working, and Surge modules install directly. Policy groups and rules need to be set up again in Clash.**

[Surge uses its own profile format](https://manual.nssurge.com/getting-started/quick-start.html).
When you move over, your nodes still connect and your modules install from a
pasted link.

## Which Surge nodes can be reused?

These protocols work in both apps:

- HTTP and SOCKS;
- Shadowsocks;
- VMess and Trojan;
- WireGuard;
- Snell.

These nodes can come in with a mihomo-format subscription URL or configuration
file, or you can add them by hand in the node editor using their server and
protocol settings.

## How to migrate

1. Ask your provider for a subscription URL in the mihomo (Clash) format, then
   add it in Clash with **Add Profile**.
2. Only have a Surge profile? Add the nodes again in Clash using the settings in
   that profile.
3. Paste your Surge module links into **Add Module** in Clash.

## How do Surge modules work in Clash?

Surge modules (`.sgmodule`) install directly into Clash
[Modules](/guide/modules): on the **Modules** page, choose **Add Module** and paste
the module link.

- **What works**: rules, rewrites, local mappings, scripts, hostnames for HTTPS
  decryption (`[MITM]`), `[Host]`, and panels.
- **What's skipped**: `[Proxy]` and `[Proxy Group]`, plus DNS scripts, rule
  scripts, and certificate replacements. **Skipped** in module details shows
  what was left out and why.
- `SUBNET` rules with an SSID or BSSID work, on the platforms listed under
  [Route by SSID](/guide/config/rules#route-by-ssid). `[SSID Setting]` is skipped.
- Anything that needs HTTPS decryption starts working once the certificate is
  installed and trusted.

Modules work on iPhone and iPad from 1.0.13 and on Mac from 1.0.15. Apple TV
doesn't support them.

## What to set up again in Clash {#what-to-configure-during-migration}

- policy groups and routing rules, rebuilt with Clash's own groups and rules;
- app preferences, to match how you work.

Once the protocol and settings match, the same server connects directly.

Return to the [compatibility overview](/guide/compatibility).
