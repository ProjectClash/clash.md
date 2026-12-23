---
title: Clash 与 sing-box 兼容吗？
description: 说明如何把 sing-box JSON 配置及 VLESS、Trojan、Hysteria2、TUIC、AnyTLS、NaiveProxy 节点迁移到 Clash。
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
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"如何把 sing-box JSON 配置迁移到 Clash？","acceptedAnswer":{"@type":"Answer","text":"Clash 用 mihomo 格式的配置。最省事的是找机场要 mihomo 格式的订阅链接；没有的话，把 sing-box 配置里的 outbounds 这一段粘贴进 Clash，节点就会导入；原来的分流和 DNS 规则在 Clash 里重新设。"}},{"@type":"Question","name":"sing-box 节点可以在 Clash 中使用吗？","acceptedAnswer":{"@type":"Answer","text":"可以，只要协议和参数 Clash 都支持。常见的 VLESS、Trojan、Hysteria2、TUIC、AnyTLS 和 NaiveProxy 都能用。"}}]}'
---

# Clash 与 sing-box 兼容吗？

**节点能直接导入，分流和 DNS 规则要重新设。**

sing-box 用 [JSON 配置](https://sing-box.sagernet.org/configuration/)，Clash 用 mihomo 格式的配置。搬过来时，节点照样连，原来的分流和 DNS 规则在 Clash 里重新设。

## 哪些 sing-box 节点可以继续使用？

参数对得上的话，这些常用协议都能在 Clash 里接着用：

- VLESS；
- Trojan；
- Shadowsocks；
- Hysteria2；
- TUIC；
- AnyTLS；
- [NaiveProxy](/zh/guide/config/outbound/naive)（1.0.22 起）；
- WireGuard；
- SSH。

全部协议见[支持的协议](/zh/guide/protocols)。

## 怎么迁移最省事？

1. 找机场要 mihomo（Clash）格式的订阅链接，在 Clash 里点**添加配置**加上。
2. 手里是 sing-box 的 JSON 配置，照[下面的办法](#json)导入节点。
3. 只有 `ss://`、`vless://`、`trojan://` 这类节点链接的话，粘贴到**添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容**（Mac 上第二步是**添加来源**），自动生成一份配置；想加进已有配置，就粘贴到它的**自建节点**里，一次一条。也可以在节点编辑器里照着参数手动加。
4. 原来只写在 sing-box 配置里的分流和 DNS 规则，在 Clash 里重新设一遍。

## 导入 sing-box 的 JSON {#json}

1. 打开 sing-box 配置，把 `outbounds` 这一段单独留下来，外面套一层大括号：
   `{ "outbounds": [ … ] }`。别整份粘贴，带着 `dns` 这些段，节点可能导不进来。
2. 粘贴到**添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容**（Mac 上第二步是**添加来源**），
   自动生成一份配置。

- **能导入**：Shadowsocks、VMess、VLESS、Trojan、Hysteria、Hysteria2、AnyTLS、NaiveProxy、SOCKS、
  HTTP 和 SSH。
- **会跳过**：TUIC、WireGuard 和其他类型。改用分享链接，或者手动加。
- **连不上**：有些参数带不过来，比如 Hysteria2 的混淆。对照原来的配置，在节点编辑器里补上。

## 要在 Clash 里重新设的 {#迁移时需要重新配置}

- sing-box 配置里 `route`、`dns` 部分的分流和 DNS 规则；
- 实验性选项：改用 Clash 里对应的稳定功能；
- 界面和系统相关的偏好。

协议、传输、TLS、认证这些参数都对得上，同一台服务器就能直接连。

返回[兼容性总览](/zh/guide/compatibility)。
