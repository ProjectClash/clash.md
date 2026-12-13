---
title: Clash 支持的代理协议
description: Clash 支持的 24 种代理与组网协议，以及 DIRECT、REJECT 等内置出站；EasyTier 仅在 Mac 上可用。附各 Apple 设备的添加方式。
head:
  - - link
    - rel: canonical
      href: https://clash.md/zh/guide/protocols
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/protocols
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Clash 支持哪些代理协议？","acceptedAnswer":{"@type":"Answer","text":"Clash 支持 24 种代理与组网协议，另有 DIRECT、DNS、REJECT、REMATCH 四种内置出站。EasyTier 只能在 Mac 上用；iPhone、iPad 与 Apple TV 会保留配置里的 EasyTier 节点，但经过它的连接会被拒绝。"}},{"@type":"Question","name":"如何在 Clash 中使用 ss:// 等分享链接？","acceptedAnswer":{"@type":"Answer","text":"先把单节点分享链接或 Base64 节点列表整理成 mihomo YAML；在 iPhone、iPad 与 Mac 上，也可以在节点编辑器里照着服务器、端口、凭据和协议参数填进去。"}},{"@type":"Question","name":"如何迁移其他 App 的配置？","acceptedAnswer":{"@type":"Answer","text":"最省事的是找一个返回 mihomo YAML 的配置链接；来自 sing-box、Surge 或 Quantumult X 的节点，也可以照着原节点的协议参数在 Clash 里重新添加。"}},{"@type":"Question","name":"开始使用 Clash 需要什么？","acceptedAnswer":{"@type":"Answer","text":"准备一份你选择并信任的 mihomo 配置或 HTTPS 配置链接，添加到 Clash 就行。"}}]}'
---

# Clash 支持的代理协议

Clash 支持 **24 种代理与组网协议**，另有 `DIRECT`、`DNS`、`REJECT` 与
`REMATCH` 四种[内置出站](/zh/guide/config/outbound/built-in)，合计 28 种出站类型。
把节点写进 mihomo YAML 配置，直接加进来就能用；也可以加一个返回这种配置的 HTTPS
配置链接。

[EasyTier](/zh/guide/config/outbound/easytier) 只能在 Mac 上用。在 iPhone、iPad
与 Apple TV 上，配置里的 EasyTier 节点会保留，但经过它的连接会被拒绝。

## 完整协议清单

- [HTTP](/zh/guide/config/outbound/http) · [SOCKS](/zh/guide/config/outbound/socks5) · [Shadowsocks](/zh/guide/config/outbound/ss) · [ShadowsocksR](/zh/guide/config/outbound/ssr) · [Snell](/zh/guide/config/outbound/snell)
- [VMess](/zh/guide/config/outbound/vmess) · [VLESS](/zh/guide/config/outbound/vless) · [Trojan](/zh/guide/config/outbound/trojan) · [AnyTLS](/zh/guide/config/outbound/anytls) · [Mieru](/zh/guide/config/outbound/mieru)
- [Sudoku](/zh/guide/config/outbound/sudoku) · [Hysteria](/zh/guide/config/outbound/hysteria) · [Hysteria2](/zh/guide/config/outbound/hysteria2) · [TUIC](/zh/guide/config/outbound/tuic) · [ShadowQUIC](/zh/guide/config/outbound/shadowquic)
- [GOST Relay](/zh/guide/config/outbound/gost-relay) · [WireGuard](/zh/guide/config/outbound/wireguard) · [Tailscale](/zh/guide/config/outbound/tailscale) · [ZeroTier](/zh/guide/config/outbound/zerotier) · [SSH](/zh/guide/config/outbound/ssh)
- [EasyTier（macOS）](/zh/guide/config/outbound/easytier) · [MASQUE](/zh/guide/config/outbound/masque) · [TrustTunnel](/zh/guide/config/outbound/trusttunnel) · [OpenVPN](/zh/guide/config/outbound/openvpn)

## 怎么把节点加进来 {#配置方式}

三端都能添加返回有效 mihomo YAML 的 HTTPS 配置链接。其他方式看设备：

- iPhone 与 iPad：YAML 文件、系统共享、剪贴板、包含配置链接的二维码，以及节点
  编辑器；
- Mac：YAML 文件、剪贴板和节点编辑器；
- Apple TV：用配置链接获取配置和里面的节点。

手里是 `ss://`、`ssr://`、`vmess://` 这类单节点分享链接，或者 Base64 节点列表？
先整理成 mihomo YAML；在 iPhone、iPad 与 Mac 上，也可以在节点编辑器里照着服务器、
端口、凭据和协议参数填进去。

## 从其他 App 迁移节点

Clash 用 mihomo YAML 当配置格式。从 sing-box（JSON）、Surge 或 Quantumult X 搬过来？
最省事的是找一个返回 mihomo YAML 的配置链接；没有的话，照着原节点的协议参数在 Clash
里重新添加。

各家 App 怎么迁最顺，见[兼容性说明](/zh/guide/compatibility)。

## 连接前对一遍 {#配置要点}

- 服务器、凭据和协议参数，用你自己选、信得过的。
- TLS、传输方式、混淆、UDP 和认证选项，跟服务器那边保持一致。
- 传输方式和 UDP 模式，选这个协议支持的。
- 保存后先测个延迟，再实际连一下试试。

## 常见问答

### iPhone 或 Apple TV 可以使用 EasyTier 吗？

不行。EasyTier 只能在 Mac 上用；iPhone、iPad 与 Apple TV 会保留配置里的
EasyTier 节点，但经过它的流量会被拒绝。Mac 上怎么配，见
[EasyTier 专题](/zh/guide/config/outbound/easytier)。

### Clash 支持 ShadowsocksR 吗？

支持。用 mihomo YAML、返回 mihomo YAML 的配置链接都行，也可以照着 `ssr://` 链接里的
参数在节点编辑器里添加。

### Clash 支持 WireGuard、OpenVPN 与 Tailscale 吗？

支持，三个都能当出站用。地址、路由、凭据这些必填项要填对；能不能连上，还要看
服务器、你当前的网络和用的是哪种 Apple 设备。

### Clash 支持 Hysteria2、TUIC 与 AnyTLS 吗？

支持。三个都能用 mihomo YAML、返回 mihomo YAML 的配置链接，或节点编辑器添加。

### Clash 支持 Surge 使用的 Snell 服务器吗？

支持，Snell v6 也行。在 Clash 里添加兼容的 Snell 服务器，再用 mihomo YAML 把对应的
策略组和规则重新搭一遍。
