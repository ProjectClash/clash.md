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
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"如何把 sing-box JSON 配置迁移到 Clash？","acceptedAnswer":{"@type":"Answer","text":"Clash 用 mihomo 格式的配置。最省事的是找机场要 mihomo 格式的订阅链接；没有的话，把整份 sing-box 配置粘贴进 Clash，节点就会导入；原来的分流和 DNS 规则在 Clash 里重新设。"}},{"@type":"Question","name":"sing-box 节点可以在 Clash 中使用吗？","acceptedAnswer":{"@type":"Answer","text":"可以，只要协议和参数 Clash 都支持。常见的 VLESS、Trojan、Hysteria2、TUIC、AnyTLS 和 NaiveProxy 都能用。"}}]}'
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
3. 只有 `ss://`、`vless://`、`trojan://` 这类节点链接的话，粘贴到**添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容**（Mac 上第二步是**添加来源**），自动生成一份配置；想加进正在用的配置，就进入**代理**，点右上角的 ＋ 粘贴链接（Mac 上点 ＋ 后选**添加分享链接…**）。也可以在节点编辑器里照着参数手动加。
4. 原来只写在 sing-box 配置里的分流和 DNS 规则，在 Clash 里重新设一遍。

## 导入 sing-box 的 JSON {#json}

1. 打开 sing-box 配置，整份复制，不用删 `dns`、`route` 这些段。里面有注释（`//` 或 `#`）的话，
   先删掉，带着注释导不进来。
2. 粘贴到**添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容**（Mac 上第二步是**添加来源**），
   自动生成一份配置。也可以在同一页直接选文件。iPhone、iPad 上要是先看到一列节点，拉到最下面点**创建节点**，再选**文件**。

比 1.0.22 (269) 早的 iPhone、iPad 版，比 1.0.22 (222) 早的 Mac 版，要先只留 `outbounds` 这一段，
外面套一层大括号：`{ "outbounds": [ … ] }`。

机场的链接给的就是 sing-box 配置？在**添加配置**里直接加这条链接。Apple TV 上，“规则”要选
“默认规则”或“懒人规则”；选“配置自带规则”，里面会没有节点。

- **能导入**：Shadowsocks、VMess、VLESS、Trojan、Hysteria、Hysteria2、AnyTLS、NaiveProxy、SOCKS、
  HTTP 和 SSH。
- **会跳过**：TUIC、WireGuard 和其他类型。改用分享链接，或者手动加。
- **连不上**：有些参数带不过来，比如 Hysteria2 的混淆。对照原来的配置，在节点编辑器里补上。

V2Ray 的 JSON 配置也能这样整份导入。

## 要在 Clash 里重新设的 {#迁移时需要重新配置}

- sing-box 配置里 `route`、`dns` 部分的分流和 DNS 规则；
- 实验性选项：改用 Clash 里对应的稳定功能；
- 界面和系统相关的偏好。

协议、传输、TLS、认证这些参数都对得上，同一台服务器就能直接连。

返回[兼容性总览](/zh/guide/compatibility)。
