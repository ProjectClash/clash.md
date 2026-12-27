---
title: Clash 与 mihomo、Clash Verge Rev、FlClash、Clash Nyanpasu、ClashMi、OpenClash 的兼容性
description: 从 Clash Verge Rev、FlClash、Clash Nyanpasu、ClashMi、OpenClash、ShellCrash 等 mihomo 客户端迁移到 Clash iOS 的完整兼容说明。
head:
  - - link
    - rel: canonical
      href: https://clash.md/zh/guide/compatibility/mihomo
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/mihomo
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Clash 兼容哪些 mihomo 客户端的配置？","acceptedAnswer":{"@type":"Answer","text":"Clash Verge Rev、FlClash、Clash Nyanpasu、ClashMi、OpenClash、ShellCrash 等 mihomo 客户端在用的标准配置文件和订阅链接，都能加到 Clash 里用。导入配置文件，节点、策略组和规则都在；加订阅链接，默认用里面的节点配默认规则，想用原来的策略组和规则，打开这份配置，在规则方案里选原始配置。"}},{"@type":"Question","name":"Clash Verge Rev 的配置地址可以用于 Clash iOS 吗？","acceptedAnswer":{"@type":"Answer","text":"可以。把同一个订阅链接加到 Clash 就行；订阅加不上时，把下载身份换成 FlClash 或 Clash Verge 再试。"}},{"@type":"Question","name":"如何把 OpenClash 配置用于 Clash iOS？","acceptedAnswer":{"@type":"Answer","text":"直接导入标准 mihomo 配置文件，需要的规则和设置在 Clash 里对应着设好。OpenWrt 上的插件设置还是在路由器上管。"}}]}'
---

# Clash 与 mihomo 客户端全兼容

Clash Verge Rev、FlClash 这些 mihomo 客户端在用的配置文件和订阅链接，加到 Clash 就能用，不用一个个重新加节点。

- **导入配置文件**：节点、策略组、规则都在。
- **加订阅链接**：默认用里面的节点配默认规则。想用原来的策略组和规则，打开这份配置，在**规则方案**里选**原始配置**；Apple TV 上把**规则**选成**配置自带规则**。

桌面端的系统代理、TUN 开关、系统路由这类设置，不一定能一一对上，详见 [TUN 配置说明](/zh/guide/config/inbound)。

## 常见 mihomo 客户端

| 客户端 | 常见平台 | 搬到 Clash |
| --- | --- | --- |
| [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev) | Windows、macOS、Linux | 导入原配置文件，或加同一个订阅链接 |
| [FlClash](https://github.com/concord-net/FlClash) | Windows、macOS、Linux、Android | 导入原配置文件，或加同一个订阅链接 |
| [Clash Nyanpasu](https://github.com/libnyanpasu/clash-nyanpasu) | Windows、macOS、Linux | 导入原配置文件，或加同一个订阅链接 |
| [ClashMi](https://github.com/KaringX/clashmi) | iOS、macOS、Android、Windows、Linux | 导入原配置文件，或加同一个订阅链接 |
| [OpenClash](https://github.com/vernesong/OpenClash) | OpenWrt | 导入标准 mihomo 配置文件；插件设置还在 OpenWrt 上管 |
| [ShellCrash](https://github.com/juewuy/ShellCrash) | 路由器与 Shell 环境 | 导入标准 mihomo 配置文件；安装和服务设置还在原来的环境里管 |

更多客户端见 mihomo 官方文档的[第三方工具与客户端列表](https://wiki.metacubex.one/startup/client/client/)。

## 可以直接带走什么？

导入的配置文件，或者选了**原始配置**的订阅，这些都会带过来：

- 节点和代理集合；
- 策略组和测速设置；
- 规则和规则集；
- DNS 和其他 Clash 支持的设置。

## 哪些要换个做法 {#平台设置如何衔接}

- 主题、窗口布局、快捷键、开机启动、备份、路由器插件这些，是原客户端自己的设置，不会跟着配置走。需要的话在 Clash 里重新设，能设哪些看你用的设备。
- 配置里写 `tun.enable: false`，关不掉 Clash 的隧道，也不会变成只开代理端口。Linux、Android 专用的设置在 Apple 设备上没有对应效果。详见 [TUN 字段参考](/zh/guide/config/inbound#fields)。
- 原客户端用 Merge、Mixin、覆写或脚本拼出最终配置的话，先导出拼好的配置文件，或者直接用原来的订阅链接。

## 最省事的迁移方式

1. 在原客户端里找到正在用的订阅链接。
2. 在 Clash 里点**添加配置**，粘贴进去。
3. 订阅加不上时，把**下载身份**换成 FlClash 或 Clash Verge 再试（[在哪改](/zh/guide/compatibility#远程请求如何标识-clash)）。
4. 更新配置，看看节点都在。
5. 测一下延迟，选好节点，连接。

## 在 iPhone、iPad 上换个写法 {#apple-平台差异}

桌面端按进程、按 App 分流的规则，在 iPhone 和 iPad 上要改成按域名、IP 或规则集分流。路由器的接口、透明代理和防火墙设置，还是留在路由器上管。

返回[兼容性总览](/zh/guide/compatibility)。
