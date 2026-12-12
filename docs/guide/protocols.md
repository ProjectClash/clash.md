---
title: Supported proxy protocols in Clash
description: The 24 proxy and networking protocols Clash supports, plus built-in outbounds such as DIRECT and REJECT; EasyTier works on Mac only. Includes how to add nodes on each Apple device.
head:
  - - link
    - rel: canonical
      href: https://clash.md/guide/protocols
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/protocols
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Which proxy protocols does Clash support?","acceptedAnswer":{"@type":"Answer","text":"Clash supports 24 proxy and networking protocols, plus four built-in outbounds: DIRECT, DNS, REJECT, and REMATCH. EasyTier works on Mac only; iPhone, iPad, and Apple TV keep EasyTier nodes in your configuration but won''t send traffic through them."}},{"@type":"Question","name":"How do I use ss:// and other share links with Clash?","acceptedAnswer":{"@type":"Answer","text":"Convert single-server share links or Base64 node lists to mihomo YAML, or type the server, port, credentials, and protocol settings into the node editor on iPhone, iPad, and Mac."}},{"@type":"Question","name":"How do I move a configuration from another app?","acceptedAnswer":{"@type":"Answer","text":"Your best bet is a Profile URL that serves mihomo YAML. Nodes from sing-box, Surge, or Quantumult X can also be re-entered in Clash by hand."}},{"@type":"Question","name":"What do I need to start using Clash?","acceptedAnswer":{"@type":"Answer","text":"Bring a mihomo configuration or HTTPS Profile URL that you choose and trust, then add it to Clash."}}]}'
---

# Supported proxy protocols in Clash

Clash supports **24 proxy and networking protocols**, plus four
[built-in outbounds](/guide/config/outbound/built-in) — `DIRECT`, `DNS`,
`REJECT`, and `REMATCH` — for 28 outbound types in all. Your nodes (individual
proxy servers) are listed in a mihomo YAML configuration. Add that file
directly, or add an HTTPS Profile URL that serves it.

[EasyTier](/guide/config/outbound/easytier) works on Mac only. On iPhone, iPad,
and Apple TV, Clash keeps any EasyTier nodes in your configuration, but won't
send traffic through them.

## Complete protocol list

- [HTTP](/guide/config/outbound/http) · [SOCKS](/guide/config/outbound/socks5) · [Shadowsocks](/guide/config/outbound/ss) · [ShadowsocksR](/guide/config/outbound/ssr) · [Snell](/guide/config/outbound/snell)
- [VMess](/guide/config/outbound/vmess) · [VLESS](/guide/config/outbound/vless) · [Trojan](/guide/config/outbound/trojan) · [AnyTLS](/guide/config/outbound/anytls) · [Mieru](/guide/config/outbound/mieru)
- [Sudoku](/guide/config/outbound/sudoku) · [Hysteria](/guide/config/outbound/hysteria) · [Hysteria2](/guide/config/outbound/hysteria2) · [TUIC](/guide/config/outbound/tuic) · [ShadowQUIC](/guide/config/outbound/shadowquic)
- [GOST Relay](/guide/config/outbound/gost-relay) · [WireGuard](/guide/config/outbound/wireguard) · [Tailscale](/guide/config/outbound/tailscale) · [ZeroTier](/guide/config/outbound/zerotier) · [SSH](/guide/config/outbound/ssh)
- [EasyTier (macOS)](/guide/config/outbound/easytier) · [MASQUE](/guide/config/outbound/masque) · [TrustTunnel](/guide/config/outbound/trusttunnel) · [OpenVPN](/guide/config/outbound/openvpn)

## Ways to add a configuration {#configuration-paths}

All three platforms accept an HTTPS Profile URL that serves valid mihomo YAML.
Everything else depends on the device:

- iPhone and iPad: YAML files, the share sheet, clipboard content, QR codes
  containing a Profile URL, and the node editor;
- Mac: YAML files, clipboard content, and the node editor;
- Apple TV: Profile URLs and the nodes contained in those Profiles.

Have a single-server share link like `ss://`, `ssr://`, or `vmess://`, or a
Base64 list of nodes? Convert it to mihomo YAML first. On iPhone, iPad, and Mac,
you can also type the server, port, credentials, and protocol settings into the
node editor.

## Move nodes from another app

Clash's configuration format is mihomo YAML. Moving from sing-box (JSON),
Surge, or Quantumult X? Your best bet is a Profile URL that serves mihomo YAML.
Otherwise, re-enter each node in Clash by hand.

For recommended migration paths by app, read the
[compatibility guide](/guide/compatibility).

## Before you connect {#configuration-essentials}

- Use servers and credentials you picked yourself and trust.
- Match TLS, transport, obfuscation, UDP, and authentication options to the
  server.
- Choose a transport and UDP mode supported by the protocol.
- After saving, run a latency test, then try a real connection.

## Frequently asked questions

### Can I use EasyTier on iPhone or Apple TV?

No. EasyTier works on Mac only. iPhone, iPad, and Apple TV keep EasyTier
nodes in your configuration but won't send traffic through them. On Mac, follow
the
[EasyTier guide](/guide/config/outbound/easytier).

### Does Clash support ShadowsocksR?

Yes. ShadowsocksR is available through mihomo YAML, a Profile URL that serves
mihomo YAML, or by typing the settings from an `ssr://` link into the node
editor.

### Does Clash support WireGuard, OpenVPN and Tailscale?

Yes, all three are available. Fill in their credentials, addresses, routes, and
other required fields correctly. Whether they actually connect still depends on
the server, your network, and which Apple device you're on.

### Does Clash support Hysteria2, TUIC and AnyTLS?

Yes. All three are supported through mihomo YAML, a Profile URL that serves
mihomo YAML, or by entering the node by hand.

### Can Clash connect to Snell servers set up for Surge? {#does-clash-support-snell-for-surge-servers}

Yes, including Snell v6. Add the Snell server in Clash, then rebuild your
Surge policy groups and rules in mihomo YAML.
