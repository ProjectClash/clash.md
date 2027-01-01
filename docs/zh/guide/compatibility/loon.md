---
title: Clash 与 Loon 兼容吗？
description: 说明如何把 Loon 的远程配置、节点、插件、复写和脚本需求迁移到 Clash iOS。
head:
  - - link
    - rel: canonical
      href: https://clash.md/zh/guide/compatibility/loon
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/loon
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Loon 的远程配置可以用于 Clash 吗？","acceptedAnswer":{"@type":"Answer","text":"机场能给出 mihomo 格式，就能直接加到 Clash。单条分享链接，进入“代理”，点右上角的 ＋ 粘贴；Loon 格式的节点文本，照着参数在节点编辑器里手动加。"}},{"@type":"Question","name":"Loon 节点可以用于 Clash 吗？","acceptedAnswer":{"@type":"Answer","text":"两边都支持的 Shadowsocks、ShadowsocksR、VMess、VLESS、Trojan、HTTP、SOCKS、WireGuard、Hysteria2 和 AnyTLS 等协议，参数对得上就能接着用。"}},{"@type":"Question","name":"如何迁移 Loon 的插件、复写和脚本？","acceptedAnswer":{"@type":"Answer","text":"Loon 插件粘贴链接就能导入 Clash 的模块，规则、复写和脚本都能用。"}}]}'
---

# Clash 与 Loon 兼容吗？

**两边都支持的节点能接着用，插件直接导入。**

Loon 的节点、规则、复写、脚本和插件都有自己的写法。搬过来时，订阅和节点换成 Clash 能用的格式，插件直接当模块装。

## 哪些 Loon 节点可以继续使用？

按 [Loon 官方节点文档](https://nsloon.app/docs/Node/)，两边都支持的协议有：

- Shadowsocks 与 ShadowsocksR；
- VMess 与 VLESS；
- Trojan；
- HTTP / HTTPS 与 SOCKS5；
- WireGuard；
- Hysteria2；
- AnyTLS。

加节点时，传输方式、TLS、Reality、混淆、加密、认证和 UDP 这些选项都对上，节点的功能才完整。

## Loon 远程配置怎么迁移？

1. 先把同一个订阅链接加到 Clash 试试（点**添加配置**，粘贴进去）。
2. 加不上时，把**下载身份**换成 FlClash 或 Clash Verge 再试（[在哪改](/zh/guide/compatibility#远程请求如何标识-clash)）。
3. 机场给的是 Loon 专用格式的话，换成它的 mihomo（Clash）格式订阅。
4. 节点链接：粘贴到**添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容**（Mac 上第二步是**添加来源**），自动生成一份配置。iPhone、iPad 上要是先看到一列节点，拉到最下面点**创建节点**，再选**文件**。想加进正在用的配置，就进入**代理**，点右上角的 ＋ 粘贴链接（Mac 上点 ＋ 后选**添加分享链接…**）。也可以在节点编辑器里照着参数加。

## 要在 Clash 里重新设的 {#在-clash-中重新建立的内容}

- 规则和策略组：用 Clash 的规则和策略组重新设；
- 用 Custom by JS 写的连接：改用 Clash 支持的协议；
- App 偏好、证书和本地数据：按你的习惯重新设。

## Loon 插件怎么导入？

Loon 插件（`.plugin`、`.lpx`）可以直接导入 Clash 的[模块](/zh/guide/modules)：到**模块**页点**添加模块**，粘贴插件链接就行。

- `[Argument]` 变成模块详情里的**设置**，可以直接改；
- 规则、复写、脚本和 HTTPS 解密的主机名都能用，经典写法和条件写法都认；
- `[Host]` 里的 `ssid:` 能用，支持的平台见[按 SSID 分流](/zh/guide/config/rules#route-by-ssid)；
- `[General]` 只认一部分，比如跳过代理的地址和 DNS 服务器；
- DNS 脚本和换证书的写法会跳过，原因见模块详情里的**已跳过**。

iPhone、iPad 1.0.13 和 Mac 1.0.15 及以后能用模块；Apple TV 不支持。

## 可以继续使用同一台服务器吗？

能。协议两边都支持、该填的参数都对上，同一个节点直接连。

返回[兼容性总览](/zh/guide/compatibility)，或查看[全部支持的协议](/zh/guide/protocols)。
