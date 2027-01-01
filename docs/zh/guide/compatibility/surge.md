---
title: Clash 与 Surge 兼容吗？
description: 说明如何把 Surge Profile 中的 Snell、Shadowsocks、Trojan、WireGuard 等节点与分流策略迁移到 Clash iOS。
head:
  - - link
    - rel: canonical
      href: https://clash.md/zh/guide/compatibility/surge
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/surge
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"如何把 Surge Profile 迁移到 Clash？","acceptedAnswer":{"@type":"Answer","text":"最省事的是用机场给的 mihomo 格式订阅链接；没有的话，照着 Surge 配置里的参数把节点重新加到 Clash，策略组和规则在 Clash 里重新设。Surge 模块粘贴链接就能导入 Clash 的模块。"}},{"@type":"Question","name":"Clash 支持 Surge 的 Snell 节点吗？","acceptedAnswer":{"@type":"Answer","text":"支持。Snell 节点可以跟着 mihomo 格式的订阅链接或配置文件一起进来，也可以在节点编辑器里手动加。"}}]}'
---

# Clash 与 Surge 兼容吗？

**两边都支持的节点能接着用，Surge 模块直接导入，策略组和规则要在 Clash 里重新设。**

[Surge 用自己的配置格式](https://manual.nssurge.com/getting-started/quick-start.html)。搬过来时，节点照样连，模块粘贴链接就能装。

## 哪些 Surge 节点可以继续使用？

这些协议两边都支持：

- HTTP 与 SOCKS；
- Shadowsocks；
- VMess 与 Trojan；
- WireGuard；
- Snell。

这些节点可以跟着 mihomo 格式的订阅链接或配置文件一起进来，也可以在节点编辑器里照着服务器和协议参数手动加。

## 怎么迁移？

1. 找机场要 mihomo（Clash）格式的订阅链接，在 Clash 里点**添加配置**加上。
2. 只有 Surge 配置的话，照着里面的节点参数，在 Clash 里重新加节点。
3. 把 Surge 模块的链接粘贴到 Clash 的**添加模块**。

## Surge 模块怎么用？

Surge 模块（`.sgmodule`）可以直接导入 Clash 的[模块](/zh/guide/modules)：到**模块**页点**添加模块**，粘贴模块链接就行。

- **能用**：规则、重写、本地映射、脚本、HTTPS 解密的主机名（`[MITM]`）、`[Host]` 和面板。
- **会跳过**：`[Proxy]`、`[Proxy Group]`，以及 DNS 脚本、规则脚本和换证书的写法。跳过了哪些、为什么，看模块详情里的**已跳过**。
- 带 SSID 或 BSSID 的 `SUBNET` 规则能用，支持的平台见[按 SSID 分流](/zh/guide/config/rules#route-by-ssid)。`[SSID Setting]` 会跳过。
- 要 HTTPS 解密的部分，装好并信任证书后才生效。

iPhone、iPad 1.0.13 和 Mac 1.0.15 及以后能用模块；Apple TV 不支持。

## 要在 Clash 里重新设的 {#迁移时需要重新配置的内容}

- 策略组和分流规则：用 Clash 的策略组和规则重新设；
- App 偏好：按你的习惯重新设。

协议和参数对得上，同一台服务器就能直接连。

返回[兼容性总览](/zh/guide/compatibility)。
