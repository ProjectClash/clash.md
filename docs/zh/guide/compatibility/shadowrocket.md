---
title: Clash 与 Shadowrocket（小火箭）兼容吗？
description: 说明如何把 Shadowrocket 小火箭的远程配置、二维码、节点参数、规则与模块需求迁移到 Clash iOS。
head:
  - - link
    - rel: canonical
      href: https://clash.md/zh/guide/compatibility/shadowrocket
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/shadowrocket
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Shadowrocket 小火箭的远程配置可以用于 Clash 吗？","acceptedAnswer":{"@type":"Answer","text":"把小火箭里的订阅链接直接加到 Clash，mihomo 格式和 Base64 节点列表都认；加不上时，把下载身份换成 FlClash 或 Clash Verge 再试。"}},{"@type":"Question","name":"如何在 Clash 中使用小火箭的 ss:// 等节点参数？","acceptedAnswer":{"@type":"Answer","text":"节点链接和 Base64 节点列表粘贴到添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容（Mac 上第二步是“添加来源”），自动生成一份配置；想加进正在用的配置，就进入代理，点右上角的 ＋ 粘贴链接（Mac 上点 ＋ 后选添加分享链接…）。订阅链接的二维码直接扫码添加。"}},{"@type":"Question","name":"如何迁移 Shadowrocket 的规则和模块？","acceptedAnswer":{"@type":"Answer","text":"模块粘贴链接就能导入 Clash 的模块；规则要用 Clash 规则重新设。"}}]}'
---

# Clash 与 Shadowrocket（小火箭）兼容吗？

**订阅、常见节点和模块都能接着用。**

小火箭里正在用的订阅链接，直接加到 Clash 就行，mihomo 格式和 Base64 节点列表都认。节点的协议和参数对得上，同一台服务器照样连。

## 小火箭远程配置怎么导入 Clash？

1. 在小火箭里复制正在用的订阅链接。
2. 在 Clash 里点**添加配置**，粘贴进去。
3. 更新配置，看看节点都在。
4. 加不上时，把**下载身份**换成 FlClash 或 Clash Verge 再试（[在哪改](/zh/guide/compatibility#远程请求如何标识-clash)）。
5. 测一下延迟，选好节点，连接。

## 如何使用分享链接和二维码？

- **订阅链接的二维码、`sub://` 订阅码、`shadowrocket://add/` 订阅链接**：在 Clash 里扫码，或粘贴到**添加配置**，就能添加。
- **节点链接**（`ss://`、`ssr://`、`vmess://`、`vless://`、`trojan://`、`hysteria2://`、`tuic://`、`anytls://`、`naive+https://` 这类）**和 Base64 节点列表**：粘贴到**添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容**（Mac 上第二步是**添加来源**），自动生成一份配置，不支持的节点会跳过。iPhone、iPad 上要是先看到一列节点，拉到最下面点**创建节点**，再选**文件**。想加进正在用的配置，就进入**代理**，点右上角的 ＋ 粘贴链接（Mac 上点 ＋ 后选**添加分享链接…**）。

## 小火箭导出的配置文件能导入吗？ {#conf}

能，里面的节点会导入进来，默认套用默认规则：

- **iPhone、iPad**：点**添加配置（＋） › 导入文件**，选中导出的 `.conf`。
- **Mac**：在“配置”页的**添加配置**卡片里点**导入**，选中导出的 `.conf`。

选不中这个文件，就先把 Clash 更新到 1.0.22。

要注意：

- 小火箭的分组和规则不会带过来，要在 Clash 里重新设。
- 能导入的是 Shadowsocks、Trojan、VMess、Snell、HTTP 和 SOCKS5 节点，其他节点改用分享链接。
- 只有规则、没有节点的 `.conf` 导入不了。

## 小火箭的模块怎么导入？

小火箭模块（`.module` 或 `.sgmodule`）可以直接导入 Clash 的[模块](/zh/guide/modules)：到**模块**页点**添加模块**，粘贴模块链接就行。

- **能用**：规则、重写、本地映射、脚本、HTTPS 解密的主机名（`[MITM]`）和面板。
- **会跳过**：加节点、加策略组的写法，以及 DNS 脚本、规则脚本和换证书的写法。原因见模块详情里的**已跳过**。
- 要 HTTPS 解密的部分，装好并信任证书后才生效。

iPhone、iPad 1.0.13 和 Mac 1.0.15 及以后能用模块；Apple TV 不支持。

## 要在 Clash 里重新设的 {#在-clash-中重新建立的内容}

- 分流规则：用 Clash 规则重新设；
- 节点分组和场景：按你的习惯重新分；
- 备份：用 Clash 自己的配置管理和备份。

## 手动加节点 {#使用单节点参数}

分享链接用不了时，在小火箭里看一下节点的服务器、端口、认证、TLS 和传输参数，到 Clash 的节点编辑器里照着填。

## 可以继续使用同一台服务器吗？

能。节点用的协议 Clash 支持，协议版本、传输、TLS、认证这些参数也都一样，就能直接连。

返回[兼容性总览](/zh/guide/compatibility)，或查看[全部支持的协议](/zh/guide/protocols)。
