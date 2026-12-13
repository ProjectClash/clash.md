---
title: 机场面板一键导入
description: 在机场面板上加一个“导入到 Clash”按钮：hako://install-config 链接格式、rules 规则方案参数、URL 编码示例、用户点开后看到的确认弹窗，以及支持的版本。
keywords:
  - Clash 一键导入
  - hako://install-config
  - clash://install-config
  - 机场面板
  - 订阅一键导入
---

# 机场面板一键导入

在面板上放一个“导入到 Clash”按钮，用户点一下就能打开 Clash，确认后订阅直接加进去，
不用复制粘贴。

## 链接格式

```text
hako://install-config?rules=<规则方案>&url=<编码后的订阅链接>
```

::: tip 版本
`hako://` 导入从 iPhone、iPad 1.0.21 (248) 和 Mac 1.0.21 (203) 开始支持，更早的版本
请用 `clash://install-config`。各项功能的起始版本见[支持的版本](#支持的版本)。
:::

| 参数 | 必填 | 说明 |
| --- | --- | --- |
| `url` | 是 | 订阅链接，整条做 URL 编码。必须是带协议和域名的完整地址，比如 `https://…`。 |
| `rules` | 否 | 导入后用哪套规则：`default`、`lazy` 或 `original`。 |

`rules` 的三个取值：

| 取值 | Clash 里叫 | 效果 |
| --- | --- | --- |
| `default` | 默认规则 | 只取订阅里的节点，套用 Clash 的默认规则。 |
| `lazy` | 懒人规则 | 只取订阅里的节点，套用 Clash 的懒人规则。 |
| `original` | 原始配置 | 订阅返回的整份配置原样运行，节点和规则都用你的。 |

::: tip 机场面板建议用 original
订阅返回的是你配好的整份配置（节点、策略组、规则都有）时，带上 `rules=original`，
用户导入后跑的就是你配的那一套。订阅里没有规则的话，Clash 会改用默认规则，并提示
“这个链接要按原始配置运行，但它的内容里没有规则，已改用默认规则。”
:::

- 不写 `rules`，或者写了 Clash 不认识的值（拼错、留空），都当没写：链接照常导入，
  不会因此报错。
- 同一条订阅已经在 Clash 里时，再点导入链接不会改它的规则方案，Clash 会提示
  “这条配置链接已在配置中心，规则方案没改，仍是「…」。”
- 取值不分大小写。同一个参数写了两次，以第一个为准。

## 完整示例

订阅链接：

```text
https://example.com/sub?token=xxx
```

编码后：

```text
https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dxxx
```

拼成导入链接（这里选了原始配置）：

```text
hako://install-config?rules=original&url=https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dxxx
```

面板前端拼链接，一行就够：

```js
const link = 'hako://install-config?rules=original&url=' + encodeURIComponent(subscribeUrl)
```

::: warning url 一定要编码
订阅链接自己就带 `?`、`&`、`=`。不编码的话，第一个 `&` 后面的内容会被当成导入链接
自己的参数，Clash 收到的订阅链接就少了一截。
:::

## 用户点开后会看到什么

Clash 不会悄悄导入，而是先弹窗问一句：

- 标题：**添加该配置链接？**
- 正文：“有链接想向 Clash 添加配置链接。”带了 `rules` 的话，下面多一行
  “规则方案：原始配置”；最后是完整的订阅链接，`token` 也会原样显示。
- 用户点**添加**才会导入，点**不添加**什么都不会发生。

iPhone、iPad 和 Mac 上都是这个流程。Apple TV 不支持从链接导入。

用户也可以把这条导入链接复制到 Clash 的“添加配置”里粘贴，或者扫它的二维码，规则方案
会按 `rules` 预先选好。

## 支持的版本

| 功能 | iPhone、iPad | Mac |
| --- | --- | --- |
| `hako://install-config` 导入 | 1.0.21 (248) 及以后 | 1.0.21 (203) 及以后 |
| `rules` 参数 | 1.0.15 (190) 及以后 | 1.0.17 (151) 及以后 |
| `install-module` 模块链接 | 1.0.13 (131) 及以后 | 1.0.15 (98) 及以后 |

更早的版本不认 `rules`，会直接忽略它，订阅照常导入。

App Store 上的版本暂时还不认 `hako://`。在它更新之前，建议面板把
`clash://install-config` 的按钮也留着，两个并排放；App Store 版更新后，只放
`hako://` 就行。

## 和 clash:// 有什么不同

`hako://install-config` 和 `clash://install-config` 的参数完全一样，`rules` 两边都认。
`clash://`、`clashmeta://`、`flclash://` 照旧能用。

区别在于：`clash://` 这几个格式，别的代理客户端也在用。用户手机上同时装了别的客户端时，
系统可能把链接交给别的 App 打开。`hako://` 是 Clash 自己的，点了就是 Clash。

给 `clash://` 链接带 `rules` 时，记得把 `rules` 写在 `url` 前面，本页的示例都是这个顺序。
有的客户端会把 `url=` 后面的整段都当成订阅链接，`rules` 写在后面就会被拼进订阅地址里。

## 模块也能一键安装

模块用的是另一条链接：

```text
hako://install-module?url=<编码后的模块链接>
```

写成 `clash://install-module` 也行。点开只会打开填好链接的“添加模块”，用户点“添加”
才会安装。模块的写法见[模块与 HTTPS 解密](/zh/guide/modules)。

## 面板按 User-Agent 决定返回什么格式？

Clash 下载订阅时发送的 `User-Agent` 开头和 mihomo 一样，面板按 mihomo 返回 YAML 就行。
完整格式见[远程请求如何标识 Clash](/zh/guide/compatibility#远程请求如何标识-clash)。
