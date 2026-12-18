---
title: Is Clash compatible with sing-box?
description: How to move sing-box JSON configurations and VLESS, Trojan, Hysteria2, TUIC, or AnyTLS nodes to Clash for iOS.
head:
  - - link
    - rel: canonical
      href: https://clash.md/guide/compatibility/sing-box
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/sing-box
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How do I move a sing-box JSON configuration to Clash?","acceptedAnswer":{"@type":"Answer","text":"Clash uses mihomo-format configurations. The easiest route is a subscription URL from your provider that serves the mihomo format. Otherwise, add your nodes to Clash again and set up your routing and DNS rules in Clash."}},{"@type":"Question","name":"Can sing-box nodes work in Clash?","acceptedAnswer":{"@type":"Answer","text":"Yes, as long as Clash supports the protocol and its settings. Common VLESS, Trojan, Hysteria2, TUIC, and AnyTLS nodes all work."}}]}'
---

# Is Clash compatible with sing-box?

**Your nodes keep working. Your configuration moves to the mihomo format.**

sing-box uses [JSON configurations](https://sing-box.sagernet.org/configuration/),
while Clash uses mihomo-format configurations. When you move over, your nodes
still connect, and you set up your routing and DNS rules again in Clash.

## Which sing-box nodes can be reused?

As long as their settings match, these common protocols carry over to Clash:

- VLESS;
- Trojan;
- Shadowsocks;
- Hysteria2;
- TUIC;
- AnyTLS;
- WireGuard;
- SSH.

See the [complete protocol list](/guide/protocols).

## Fastest migration path

1. Ask your provider for a subscription URL in the mihomo (Clash) format, then
   add it in Clash with **Add Profile**.
2. Only have single share links such as `ss://`, `vless://`, or `trojan://`?
   Paste them into **Add Profile (+) › Use Custom Nodes › File › Paste YAML text** (on Mac, the second step is **Add Source**) to create a profile. To add one to
   an existing profile, paste it into that profile's **Custom Nodes**, one at a
   time, or add the node by hand in the node editor.
3. Set up again in Clash any routing and DNS rules that only lived in your
   sing-box configuration.

## What to set up again in Clash {#what-to-configure-during-migration}

- routing and DNS rules from the `route` and `dns` parts of your sing-box
  configuration;
- experimental options: use the matching stable feature in Clash instead;
- interface and system preferences.

When the protocol, transport, TLS, authentication, and other settings all
match, the same server connects directly.

Return to the [compatibility overview](/guide/compatibility).
