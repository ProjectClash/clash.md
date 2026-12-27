---
title: Clash 与 Quantumult X 兼容吗？
description: 说明如何把 Quantumult X 的配置、节点、策略、重写和过滤需求迁移到 Clash iOS。
head:
  - - link
    - rel: canonical
      href: https://clash.md/zh/guide/compatibility/quantumult-x
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/quantumult-x
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"如何把 Quantumult X 配置迁移到 Clash？","acceptedAnswer":{"@type":"Answer","text":"最省事的是用机场给的 mihomo 格式订阅链接；单条节点可以粘贴分享链接或照着参数手动加。本地的重写、过滤和定时任务片段，粘贴链接就能当模块导入；分流规则在 Clash 里重新设。"}},{"@type":"Question","name":"Quantumult X 的远程配置可以用于 Clash 吗？","acceptedAnswer":{"@type":"Answer","text":"机场能给出 mihomo 格式，就能直接加到 Clash。单条节点，进入“代理”，点右上角的 ＋ 粘贴链接，或者在节点编辑器里手动加。"}}]}'
---

# Clash 与 Quantumult X 兼容吗？

**常见节点能接着用，重写、过滤和定时任务能当模块导入，分流规则要在 Clash 里重新设。**

Quantumult X 有[自己的配置写法](https://github.com/crossutility/Quantumult-X/blob/master/sample.conf)。搬过来时，节点走订阅链接或者手动加，本地的重写、过滤、定时任务片段当模块导入，分流用 Clash 规则重新设。

## 哪些内容可以继续使用？

- 订阅链接，给的是 mihomo 格式或 Base64 节点列表都行；
- `ss://`、`ssr://`、`vmess://` 这类节点链接：粘贴到**添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容**（Mac 上第二步是**添加来源**），或者照下面的办法加进正在用的配置；
- 其他能在节点编辑器里照着参数重新加的服务器。

## 怎么迁移？

1. 找机场要 mihomo（Clash）格式的订阅链接。
2. 在 Clash 里点**添加配置**加上；加不上时换一下**下载身份**（[在哪改](/zh/guide/compatibility#远程请求如何标识-clash)）。
3. 节点链接和 Base64 节点列表：粘贴到**添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容**（Mac 上第二步是**添加来源**），自动生成一份配置。iPhone、iPad 上要是先看到一列节点，拉到最下面点**创建节点**，再选**文件**。想加进正在用的配置，就进入**代理**，点右上角的 ＋ 粘贴链接（Mac 上点 ＋ 后选**添加分享链接…**）。
4. 原来的分流规则，用 Clash 规则重新设。

## 重写与定时任务怎么导入？

以 `.conf` 或 `.snippet` 结尾，或者含 `[rewrite_local]`、`[mitm]`、`[filter_local]`、`[task_local]` 段的资源，可以直接导入 Clash 的[模块](/zh/guide/modules)：到**模块**页点**添加模块**，粘贴链接就行。

- `[rewrite_local]`：跳转、请求和响应正文重写、请求头重写、脚本都能用；
- `[mitm]`：主机名加进 HTTPS 解密范围；
- `[filter_local]`：规则能用；
- `[task_local]`：变成定时运行的脚本。

`rewrite_remote`、`filter_remote` 指向的远程资源不会自动读取。`rewrite_remote` 里的链接可以一个个加成模块；`filter_remote` 里的规则列表加不成。DNS 脚本和换证书的写法会跳过，原因见模块详情里的**已跳过**。

iPhone、iPad 1.0.13 和 Mac 1.0.15 及以后能用模块；Apple TV 不支持。

## 要在 Clash 里重新设的 {#迁移时需要重新配置的内容}

- 分流规则：Quantumult X 专用的写法，用 Clash 规则重新写；
- App 偏好：按你的习惯重新设。

协议和参数对得上，同一台服务器就能直接连。

返回[兼容性总览](/zh/guide/compatibility)。
