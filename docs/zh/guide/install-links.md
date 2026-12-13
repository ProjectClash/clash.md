---
title: 机场面板一键导入
description: 在机场面板上放一个“导入到 Clash”按钮，用户点一下就能把订阅加进 Clash。链接怎么写、规则怎么选、哪些版本能用，这一页都有。
keywords:
  - Clash 一键导入
  - hako://install-config
  - clash://install-config
  - 机场面板
  - 订阅一键导入
---

# 机场面板一键导入

在面板上放一个“导入到 Clash”按钮。用户点一下、确认一下，订阅就加好了，不用复制粘贴。

## 导入链接怎么写

```text
hako://install-config?rules=<规则方案>&url=<编码后的订阅链接>
```

::: tip 版本
iPhone、iPad 1.0.21 (248) 和 Mac 1.0.21 (203) 及以后能用。更早的版本请用
`clash://install-config`，详见[支持的版本](#支持的版本)。
:::

| 参数 | 要不要写 | 填什么 |
| --- | --- | --- |
| `url` | 必须写 | 你的订阅链接，编码后再放进来，见[完整示例](#完整示例)。 |
| `rules` | 可以不写 | 导入后用哪套规则：`default`、`lazy` 或 `original`。 |

| `rules` 填 | Clash 里显示为 | 用户拿到的是 |
| --- | --- | --- |
| `default` | 默认规则 | 你的节点 + Clash 自带的规则和 DNS |
| `lazy` | 懒人规则 | 你的节点 + Clash 自带的懒人规则和 DNS |
| `original` | 原始配置 | 你配好的整份配置，节点、DNS、规则都不变 |

::: tip 机场面板建议用 original
用 `original`，用户拿到的就是你配好的那一套，节点、DNS、规则都和你设置的一样。

用默认规则或懒人规则的话，你在配置里设置的 DNS 和规则都不会生效，有的节点可能连不上。

订阅里没有规则时，Clash 会自动改用默认规则，并告诉用户。
:::

- 不写 `rules` 或写错了，订阅照常导入，不会报错。
- 已经导入过的订阅，再点一次也不会改它的规则。

## 完整示例

订阅链接：

```text
https://example.com/sub?token=xxx
```

编码后：

```text
https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dxxx
```

导入链接（用原始配置）：

```text
hako://install-config?rules=original&url=https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dxxx
```

面板用 JavaScript 的话，一行就能拼好：

```js
const link = 'hako://install-config?rules=original&url=' + encodeURIComponent(subscribeUrl)
```

::: warning 订阅链接一定要编码
不编码的话，订阅可能导不进来。
:::

## 用户点开后会看到什么

Clash 会先弹窗确认，显示订阅链接；带了 `rules` 的话，也会显示规则方案。用户点**添加**才会导入，点**不添加**就什么都不会发生。

iPhone、iPad 和 Mac 都一样。Apple TV 不能从链接导入。

用户也可以把导入链接粘贴到 Clash 的“添加配置”里，或者扫它的二维码，规则一样会按 `rules` 选好。

## 支持的版本

| 功能 | iPhone、iPad | Mac |
| --- | --- | --- |
| 用 `hako://` 链接导入 | 1.0.21 (248) 及以后 | 1.0.21 (203) 及以后 |
| 用 `rules` 指定规则 | 1.0.15 (190) 及以后 | 1.0.17 (151) 及以后 |
| 模块一键安装 | 1.0.13 (131) 及以后 | 1.0.15 (98) 及以后 |

更早的版本会忽略 `rules`，订阅照常导入。

App Store 版暂时还不支持 `hako://`。在它更新之前，请把 `clash://install-config` 的按钮
也留着，两个并排放；App Store 版更新后，只放 `hako://` 就行。

## 和 clash:// 有什么不同

`hako://` 链接点了打开的就是 Clash。`clash://` 链接在装了别的代理 App 的手机上，可能会被
那个 App 打开。

两种链接除了开头，其余写法完全一样。以前的 `clash://`、`clashmeta://`、`flclash://` 链接
照样能用。

给 `clash://` 链接加 `rules` 时，请把 `rules` 放在 `url` 前面，本页示例都是这样写的。放在
后面的话，在别的 App 里打开时，订阅链接可能会被改坏。

## 模块也能一键安装

```text
hako://install-module?url=<编码后的模块链接>
```

开头写成 `clash://` 也行。用户点开、确认后，模块就装上了。模块怎么写见
[模块与 HTTPS 解密](/zh/guide/modules)。

## 面板按客户端返回不同格式？

给 Clash 返回 mihomo 格式就行。Clash 下载订阅时报的名字（User-Agent）见
[远程请求如何标识 Clash](/zh/guide/compatibility#远程请求如何标识-clash)。
