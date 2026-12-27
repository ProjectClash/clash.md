---
title: Supported proxy protocols in Clash
description: The 25 proxy and networking protocols Clash supports, plus built-in outbounds such as DIRECT and REJECT; EasyTier works on Mac only. Includes how to add nodes on each Apple device.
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
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Which proxy protocols does Clash support?","acceptedAnswer":{"@type":"Answer","text":"Clash supports 25 proxy and networking protocols, plus four built-in outbounds: DIRECT, DNS, REJECT, and REMATCH. EasyTier works on Mac only; iPhone, iPad, and Apple TV keep EasyTier nodes in your configuration but won''t send traffic through them."}},{"@type":"Question","name":"How do I use ss:// and other share links with Clash?","acceptedAnswer":{"@type":"Answer","text":"On iPhone, iPad, and Mac, paste share links or a Base64 node list into Add Profile (+) › Use Custom Nodes › File › Paste YAML text (on Mac, the second step is Add Source) and Clash creates a profile from them. On iPhone and iPad, if you see a list of nodes first, scroll to the bottom, tap Create Nodes, then choose File. You can also enter a node by hand in the node editor."}},{"@type":"Question","name":"How do I move a configuration from another app?","acceptedAnswer":{"@type":"Answer","text":"Your best bet is a Profile URL that serves mihomo YAML. You can paste in a whole sing-box configuration to import its nodes. Nodes from Surge or Quantumult X can be re-entered in Clash using their protocol settings."}},{"@type":"Question","name":"What do I need to start using Clash?","acceptedAnswer":{"@type":"Answer","text":"Bring a mihomo configuration or HTTPS Profile URL that you choose and trust, then add it to Clash."}}]}'
---

# Supported proxy protocols in Clash

Clash supports **25 proxy and networking protocols**, plus four
[built-in outbounds](/guide/config/outbound/built-in) — `DIRECT`, `DNS`,
`REJECT`, and `REMATCH` — for 29 outbound types in all. Put your nodes
(individual proxy servers) in a mihomo YAML configuration and add the file, or
add an HTTPS Profile URL that serves one.

[EasyTier](/guide/config/outbound/easytier) works on Mac only. On iPhone, iPad,
and Apple TV, Clash keeps any EasyTier nodes in your configuration but won't
send traffic through them.

## Complete protocol list

- [HTTP](/guide/config/outbound/http) · [SOCKS](/guide/config/outbound/socks5) · [Shadowsocks](/guide/config/outbound/ss) · [ShadowsocksR](/guide/config/outbound/ssr) · [Snell](/guide/config/outbound/snell)
- [VMess](/guide/config/outbound/vmess) · [VLESS](/guide/config/outbound/vless) · [Trojan](/guide/config/outbound/trojan) · [AnyTLS](/guide/config/outbound/anytls) · [NaiveProxy](/guide/config/outbound/naive) · [Mieru](/guide/config/outbound/mieru)
- [Sudoku](/guide/config/outbound/sudoku) · [Hysteria](/guide/config/outbound/hysteria) · [Hysteria2](/guide/config/outbound/hysteria2) · [TUIC](/guide/config/outbound/tuic) · [ShadowQUIC](/guide/config/outbound/shadowquic)
- [GOST Relay](/guide/config/outbound/gost-relay) · [WireGuard](/guide/config/outbound/wireguard) · [Tailscale](/guide/config/outbound/tailscale) · [ZeroTier](/guide/config/outbound/zerotier) · [SSH](/guide/config/outbound/ssh)
- [EasyTier (macOS)](/guide/config/outbound/easytier) · [MASQUE](/guide/config/outbound/masque) · [TrustTunnel](/guide/config/outbound/trusttunnel) · [OpenVPN](/guide/config/outbound/openvpn)

## How to add your nodes {#configuration-paths}

All three platforms take an HTTPS Profile URL that serves valid mihomo YAML.
Beyond that, it depends on the device:

- iPhone and iPad: YAML files, the share sheet, the clipboard, QR codes
  containing a Profile URL, and the node editor;
- Mac: YAML files, the clipboard, QR codes containing a Profile URL, and the node
  editor;
- Apple TV: Profile URLs, which bring their nodes along, or profiles from your
  iPhone, iPad, or Mac restored from iCloud.

Got share links like `ss://`, `vmess://`, or `naive+https://`, or a Base64 list
of nodes? On iPhone, iPad, and Mac, paste them into
**Add Profile (+) › Use Custom Nodes › File › Paste YAML text** (on Mac, the
second step is **Add Source**) to create a profile. On iPhone and iPad, if you
see a list of nodes first, scroll to the bottom, tap **Create Nodes**, then
choose **File**. You can also type the server, port, credentials, and protocol settings into the node editor.

## Move nodes from another app

Clash speaks mihomo YAML. Coming from sing-box (JSON), Surge, or Quantumult X?
Your best bet is a Profile URL that serves mihomo YAML. No such URL? Paste in
[your whole sing-box configuration](/guide/compatibility/sing-box#json) to import
its nodes. For the others, re-enter each node in Clash using its protocol settings.

For the smoothest route from each app, see the
[compatibility guide](/guide/compatibility).

## Before you connect {#configuration-essentials}

- Use servers and credentials you picked yourself and trust.
- Match TLS, transport, obfuscation, UDP, and authentication options to the
  server.
- Pick a transport and UDP mode the protocol supports.
- Once it's saved, run a latency test, then try a real connection.

## Frequently asked questions

### Can I use EasyTier on iPhone or Apple TV?

No. EasyTier works on Mac only. iPhone, iPad, and Apple TV keep EasyTier
nodes in your configuration but won't send traffic through them. On Mac,
follow the [EasyTier guide](/guide/config/outbound/easytier).

### Does Clash support ShadowsocksR?

Yes. Paste an `ssr://` link, or add it through mihomo YAML or a Profile URL that
serves mihomo YAML. You can also type the settings into the node editor.

### Does Clash support WireGuard, OpenVPN and Tailscale?

Yes, all three. Fill in their addresses, routes, credentials, and other
required fields correctly. Whether they actually connect still depends on the
server, your network, and which Apple device you're on.

### Does Clash support Hysteria2, TUIC and AnyTLS?

Yes. Add any of them through mihomo YAML, a Profile URL that serves mihomo
YAML, or by entering the node by hand.

### Does Clash support NaiveProxy? {#naiveproxy}

Yes, from version 1.0.22. Paste a `naive+https://` or `naive+quic://` link,
import a sing-box configuration, or enter the node by hand. See
[NaiveProxy](/guide/config/outbound/naive).

### Can Clash connect to Snell servers set up for Surge? {#does-clash-support-snell-for-surge-servers}

Yes, Snell v6 included. Add the Snell server in Clash, then rebuild your Surge
policy groups and rules in mihomo YAML.
