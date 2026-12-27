---
title: Is Clash compatible with sing-box?
description: How to move sing-box JSON configurations and VLESS, Trojan, Hysteria2, TUIC, AnyTLS, or NaiveProxy nodes to Clash.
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
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How do I move a sing-box JSON configuration to Clash?","acceptedAnswer":{"@type":"Answer","text":"Clash uses mihomo-format configurations. The easiest route is a subscription URL from your provider that serves the mihomo format. Otherwise, paste your whole sing-box configuration into Clash to import your nodes, then set up your routing and DNS rules in Clash."}},{"@type":"Question","name":"Can sing-box nodes work in Clash?","acceptedAnswer":{"@type":"Answer","text":"Yes, as long as Clash supports the protocol and its settings. Common VLESS, Trojan, Hysteria2, TUIC, AnyTLS, and NaiveProxy nodes all work."}}]}'
---

# Is Clash compatible with sing-box?

**Your nodes import directly. Set up routing and DNS rules again.**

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
- [NaiveProxy](/guide/config/outbound/naive) (from version 1.0.22);
- WireGuard;
- SSH.

See the [complete protocol list](/guide/protocols).

## Fastest migration path

1. Ask your provider for a subscription URL in the mihomo (Clash) format, then
   add it in Clash with **Add Profile**.
2. Have a sing-box JSON configuration? Import its nodes [as shown below](#json).
3. Only have single share links such as `ss://`, `vless://`, or `trojan://`?
   Paste them into **Add Profile (+) › Use Custom Nodes › File › Paste YAML text** (on Mac, the second step is **Add Source**) to create a profile. To add one to
   the profile you're using, go to **Proxies**, tap + in the top-right corner, and paste
   the link (on Mac, click + and choose **Add from a Share Link…**). You can also add the node by hand in
   the node editor.
4. Set up again in Clash any routing and DNS rules that only lived in your
   sing-box configuration.

## Import sing-box JSON {#json}

1. Open your sing-box configuration and copy all of it. Sections such as `dns`
   and `route` can stay. If it has comments (`//` or `#`), delete them first; a
   file with comments won't import.
2. Paste it into **Add Profile (+) › Use Custom Nodes › File › Paste YAML text**
   (on Mac, the second step is **Add Source**) to create a profile. You can also
   choose the file on the same page. On iPhone and iPad, if you see a list of
   nodes first, scroll to the bottom, tap **Create Nodes**, then choose **File**.

On versions before 1.0.22 (269) on iPhone and iPad, or 1.0.22 (222) on Mac, keep
only the `outbounds` part first, wrapped in braces: `{ "outbounds": [ … ] }`.

Does your provider's URL serve a sing-box configuration? Add that URL with
**Add Profile**. On Apple TV, set **Rules** to Default Rules or Lazy Rules. With
Profile's own rules, the profile has no nodes.

- **What imports**: Shadowsocks, VMess, VLESS, Trojan, Hysteria, Hysteria2,
  AnyTLS, NaiveProxy, SOCKS, HTTP, and SSH.
- **What's skipped**: TUIC, WireGuard, and other types. Use share links or add
  them by hand.
- **A node won't connect**: some settings don't come along, such as Hysteria2
  obfuscation. Check your old configuration and fill them in with the node
  editor.

A whole V2Ray JSON configuration imports the same way.

## What to set up again in Clash {#what-to-configure-during-migration}

- routing and DNS rules from the `route` and `dns` parts of your sing-box
  configuration;
- experimental options: use the matching stable feature in Clash instead;
- interface and system preferences.

When the protocol, transport, TLS, authentication, and other settings all
match, the same server connects directly.

Return to the [compatibility overview](/guide/compatibility).
