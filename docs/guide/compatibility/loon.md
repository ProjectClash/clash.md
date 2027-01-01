---
title: Is Clash compatible with Loon?
description: How to move Loon remote profiles, nodes, plugins, rewrites, and script needs to Clash for iOS.
head:
  - - link
    - rel: canonical
      href: https://clash.md/guide/compatibility/loon
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/loon
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Can I use a Loon remote profile in Clash?","acceptedAnswer":{"@type":"Answer","text":"Yes, if your provider can serve the mihomo format. To add a single share link, go to Proxies, tap + in the top-right corner, and paste it; for nodes written in Loon''s own format, add them by hand in the node editor."}},{"@type":"Question","name":"Can Loon nodes be used in Clash?","acceptedAnswer":{"@type":"Answer","text":"Protocols both apps support, including Shadowsocks, ShadowsocksR, VMess, VLESS, Trojan, HTTP, SOCKS, WireGuard, Hysteria2, and AnyTLS, keep working when their settings match."}},{"@type":"Question","name":"How do I move Loon plugins, rewrites and scripts?","acceptedAnswer":{"@type":"Answer","text":"Loon plugins install into Clash Modules from a pasted link, with their rules, rewrites, and scripts working."}}]}'
---

# Is Clash compatible with Loon?

**Nodes both apps support keep working, and plugins install directly.**

Loon has its own syntax for nodes, rules, rewrites, scripts, and plugins. When
you move over, bring your subscription and nodes in a format Clash can use, and
install your plugins as modules.

## Which Loon nodes can be reused?

According to the [official Loon node documentation](https://nsloon.app/docs/Node/), protocols both apps support include:

- Shadowsocks and ShadowsocksR;
- VMess and VLESS;
- Trojan;
- HTTP / HTTPS and SOCKS5;
- WireGuard;
- Hysteria2;
- AnyTLS.

When you add a node, match its transport, TLS, Reality, obfuscation,
encryption, authentication, and UDP options so everything works.

## How do I migrate a Loon remote profile?

1. Try adding the same subscription URL to Clash first (choose **Add Profile** and
   paste it in).
2. If it won't add, switch **Download Identity** to FlClash or Clash Verge and
   try again ([where to find it](/guide/compatibility#how-remote-requests-identify-clash)).
3. If your provider gives you a Loon-only format, switch to its mihomo (Clash)
   subscription instead.
4. Paste node links into **Add Profile (+) › Use Custom Nodes › File › Paste YAML text** (on Mac, the second step is **Add Source**) to create a profile. On
   iPhone and iPad, if you see a list of nodes first, scroll to the bottom, tap
   **Create Nodes**, then choose **File**. To add one to the
   profile you're using, go to **Proxies**, tap + in the top-right corner, and paste
   the link (on Mac, click + and choose **Add from a Share Link…**).
   You can also add the node by hand in the node editor.

## What to set up again in Clash {#what-to-recreate-in-clash}

- rules and policy groups, rebuilt with Clash's own rules and groups;
- connections written with Custom by JS, moved to a protocol Clash supports;
- app preferences, certificates, and local data, set up the way you like.

## How do I import Loon plugins?

Loon plugins (`.plugin` or `.lpx`) install directly into Clash
[Modules](/guide/modules): on the **Modules** page, choose **Add Module** and paste
the plugin link.

- `[Argument]` becomes **Settings** in module details, where you can change it;
- rules, rewrites, scripts, and hostnames for HTTPS decryption all work, in both
  the classic and conditional syntax;
- `ssid:` lines in `[Host]` work, on the platforms listed under
  [Route by SSID](/guide/config/rules#route-by-ssid);
- `[General]` accepts only some keys, such as addresses that skip the proxy and
  DNS servers;
- DNS scripts and certificate replacements are skipped; **Skipped** in module
  details says why.

Modules work on iPhone and iPad from 1.0.13 and on Mac from 1.0.15. Apple TV
doesn't support them.

## Can I keep using the same server?

Yes. When both apps support its protocol and every required setting matches,
the same node connects directly.

Return to the [compatibility overview](/guide/compatibility), or see [all supported protocols](/guide/protocols).
