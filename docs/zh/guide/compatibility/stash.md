---
title: Clash 与 Stash 兼容吗？
description: 说明如何把 Stash 的 Clash YAML、远程配置、节点、覆写、脚本和规则需求迁移到 Clash iOS。
head:
  - - link
    - rel: canonical
      href: https://clash.md/zh/guide/compatibility/stash
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/stash
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Stash 配置可以用于 Clash 吗？","acceptedAnswer":{"@type":"Answer","text":"标准 Clash 或 mihomo 配置文件可以直接导入。Stash 的覆写粘贴链接就能当模块导入，HTTPS 解密、重写和脚本都能用。"}},{"@type":"Question","name":"Stash 的远程配置可以用于 Clash 吗？","acceptedAnswer":{"@type":"Answer","text":"可以，只要订阅链接给的是标准 Clash 或 mihomo 配置。把同一个链接加到 Clash；加不上时，把下载身份换成 FlClash 或 Clash Verge 再试。"}}]}'
---

# Clash 与 Stash 兼容吗？

**标准 Clash / mihomo 配置和订阅链接，在 Clash 里都能用。**

你在 Stash 里用的如果是标准 Clash 或 mihomo 配置：

- **导入配置文件**：节点、策略组、规则都在。
- **加订阅链接**：默认用里面的节点配默认规则。想用原来的策略组和规则，打开这份配置，在**规则方案**里选**原始配置**；Apple TV 上把**规则**选成**配置自带规则**。

覆写也能当模块装。

## 什么可以直接迁移？

导入的配置文件，或者选了**原始配置**的订阅，这些都会带过来：

- 节点、代理集合和规则集；
- 策略组、测速设置和分流规则；
- 两边都支持的 DNS 和其他设置。

## 最省事的迁移方式

1. 复制 Stash 当前配置用的订阅链接。
2. 在 Clash 里点**添加配置**，粘贴进去。
3. Stash 用的是本地配置文件的话，也可以用文件导入，或者从系统“共享”发给 Clash。
4. 更新配置，看看节点都在。
5. 订阅加不上时，把**下载身份**换成 FlClash 或 Clash Verge 再试（[在哪改](/zh/guide/compatibility#远程请求如何标识-clash)）。

## 要在 Clash 里重新设的 {#在-clash-中重新建立的-stash-功能}

- 覆写：当模块导入，见下文；
- 跟着 Wi-Fi 切换的策略组（`ssid-policy`）：改写成[按 SSID 分流](/zh/guide/config/rules#route-by-ssid)的规则；
- 按需连接、同步、远程控制和 App 偏好：按你的习惯在 Clash 里重新设。

## Stash 覆写怎么导入？

覆写文件（`.stoverride`）可以直接导入 Clash 的[模块](/zh/guide/modules)：到**模块**页点**添加模块**，粘贴覆写链接就行。

- **能用**：规则和规则集，`http` 下的 HTTPS 解密、重写和脚本，定时脚本，DNS 和 hosts；tiles 会变成模块详情里的面板。
- **会跳过**：覆写里加的节点（`proxies`），这些要写进配置本身。
- `dns.enhanced-mode` 这类和 Clash 设置冲突的项，以 Clash 为准。

Stash 用好几个覆写拼配置的话，每个覆写分别加成一个模块。

iPhone、iPad 1.0.13 和 Mac 1.0.15 及以后能用模块；Apple TV 不支持。

## 可以继续使用同一台服务器吗？

能。两边用的是同样的标准节点配置，同一台服务器直接连。

返回[兼容性总览](/zh/guide/compatibility)。
