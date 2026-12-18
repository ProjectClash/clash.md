---
title: Clash 与 sing-box 兼容吗？
description: 说明如何把 sing-box JSON 配置及 VLESS、Trojan、Hysteria2、TUIC、AnyTLS 节点迁移到 Clash iOS。
head:
  - - link
    - rel: canonical
      href: https://clash.md/zh/guide/compatibility/sing-box
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/sing-box
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"如何把 sing-box JSON 配置迁移到 Clash？","acceptedAnswer":{"@type":"Answer","text":"Clash 用 mihomo 格式的配置。最省事的是找机场要 mihomo 格式的订阅链接；没有的话，把节点重新加到 Clash，原来的分流和 DNS 规则在 Clash 里重新设。"}},{"@type":"Question","name":"sing-box 节点可以在 Clash 中使用吗？","acceptedAnswer":{"@type":"Answer","text":"可以，只要协议和参数 Clash 都支持。常见的 VLESS、Trojan、Hysteria2、TUIC 和 AnyTLS 都能用。"}}]}'
---

# Clash 与 sing-box 兼容吗？

**节点能接着用，配置要换成 mihomo 格式。**

sing-box 用 [JSON 配置](https://sing-box.sagernet.org/configuration/)，Clash 用 mihomo 格式的配置。搬过来时，节点照样连，原来的分流和 DNS 规则在 Clash 里重新设。

## 哪些 sing-box 节点可以继续使用？

参数对得上的话，这些常用协议都能在 Clash 里接着用：

- VLESS；
- Trojan；
- Shadowsocks；
- Hysteria2；
- TUIC；
- AnyTLS；
- WireGuard；
- SSH。

全部协议见[支持的协议](/zh/guide/protocols)。

## 怎么迁移最省事？

1. 找机场要 mihomo（Clash）格式的订阅链接，在 Clash 里点**添加配置**加上。
2. 只有 `ss://`、`vless://`、`trojan://` 这类节点链接的话，粘贴到**添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容**（Mac 上第二步是**添加来源**），自动生成一份配置；想加进已有配置，就粘贴到它的**自建节点**里，一次一条。也可以在节点编辑器里照着参数手动加。
3. 原来只写在 sing-box 配置里的分流和 DNS 规则，在 Clash 里重新设一遍。

## 要在 Clash 里重新设的 {#迁移时需要重新配置}

- sing-box 配置里 `route`、`dns` 部分的分流和 DNS 规则；
- 实验性选项：改用 Clash 里对应的稳定功能；
- 界面和系统相关的偏好。

协议、传输、TLS、认证这些参数都对得上，同一台服务器就能直接连。

返回[兼容性总览](/zh/guide/compatibility)。
