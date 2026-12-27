---
title: Clash 与 mihomo、sing-box、Surge、Quantumult X、Shadowrocket、Stash、Loon 的兼容性
description: 汇总 Clash 与 mihomo、sing-box、Surge、Quantumult X、Shadowrocket 小火箭、Stash 和 Loon 的配置地址、YAML 文件、节点迁移方式与协议兼容性。
head:
  - - link
    - rel: canonical
      href: https://clash.md/zh/guide/compatibility
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Shadowrocket 小火箭的远程配置可以继续使用吗？","acceptedAnswer":{"@type":"Answer","text":"把小火箭里的订阅链接直接加到 Clash 就行，mihomo 格式和 Base64 节点列表都认。小火箭的模块粘贴链接就能导入；自己写的规则和 App 设置，要在 Clash 里重新弄一遍。"}},{"@type":"Question","name":"服务商提供的配置地址可以继续使用吗？","acceptedAnswer":{"@type":"Answer","text":"机场给的是 mihomo 格式或 Base64 节点列表，都能直接用。有的机场按 App 名字决定给什么格式，订阅加不上时，把下载身份换成 FlClash 或 Clash Verge 再试。"}},{"@type":"Question","name":"可以继续使用同一台服务器吗？","acceptedAnswer":{"@type":"Answer","text":"能，只要它用的协议 Clash 支持，需要的参数也都对得上。"}},{"@type":"Question","name":"单条 ss:// 链接或 Base64 节点列表怎么用？","acceptedAnswer":{"@type":"Answer","text":"粘贴到添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容（Mac 上第二步是“添加来源”），一次贴多条也行，Clash 会自动生成一份配置，默认套用默认规则。不支持的节点会跳过，并提示跳过了几个。想加进正在用的配置，就进入代理，点右上角的 ＋ 粘贴链接（Mac 上点 ＋ 后选添加分享链接…）。"}}]}'
---

# Clash 与常见代理软件的兼容性

**先说结论：** 订阅链接给的是 mihomo 格式或 Base64 节点列表，加到 Clash 就能用；mihomo 和 Stash 的标准配置文件直接导入。从 sing-box、Surge、Quantumult X、小火箭或 Loon 搬过来，Clash 支持的协议照样连，别家 App 的模块粘贴链接就能装。

## 按你现在使用的软件查看

| 你现在用 | 搬过来怎么做 | 详细说明 |
| --- | --- | --- |
| Clash / mihomo | 配置文件直接导入，订阅链接直接加 | [mihomo 兼容说明](/zh/guide/compatibility/mihomo) |
| Stash | 配置文件直接导入，订阅链接直接加；覆写当模块装 | [Stash 兼容说明](/zh/guide/compatibility/stash) |
| sing-box | 用 mihomo 格式的订阅链接，或者把整份配置粘贴进来 | [sing-box 兼容说明](/zh/guide/compatibility/sing-box) |
| Surge | 用 mihomo 格式的订阅链接，Snell 节点也能用；模块直接装 | [Surge 兼容说明](/zh/guide/compatibility/surge) |
| Quantumult X | 用 mihomo 格式的订阅链接；重写、过滤和定时任务当模块装 | [Quantumult X 兼容说明](/zh/guide/compatibility/quantumult-x) |
| Shadowrocket（小火箭） | 订阅链接直接加，导出的 `.conf` 能导入节点；模块直接装 | [Shadowrocket 兼容说明](/zh/guide/compatibility/shadowrocket) |
| Loon | 用 mihomo 格式的订阅链接；插件当模块装 | [Loon 兼容说明](/zh/guide/compatibility/loon) |

## 能带走什么 {#兼容-分为三层}

- **整份配置**：mihomo 格式的配置文件，直接导入。
- **订阅链接**：mihomo 格式、只给节点列表（Base64）的都能直接加，默认用里面的节点配默认规则。mihomo 格式的想用原来的策略组和规则，打开这份配置，在**规则方案**里选**原始配置**；Apple TV 上把**规则**选成**配置自带规则**。
- **服务器**：用的协议 Clash 支持，就能照样连。
- **模块**：别家 App 的模块粘贴链接就能装，用不上的部分会列在**已跳过**里。

别家 App 自己的设置和规则写法带不过来，要用 Clash 的规则和设置重新弄一遍。

## Clash 可以直接导入什么？

| 你手上有 | 在 Clash 里这样做 |
| --- | --- |
| mihomo 配置文件 | 直接导入 |
| 订阅链接（mihomo 格式或 Base64 节点列表） | 点**添加配置**粘贴进去；加不上时换一下[下载身份](#远程请求如何标识-clash) |
| 订阅链接的二维码 | 扫码添加 |
| `ss://`、`vmess://` 这类节点链接，或 Base64 节点列表 | 粘贴到**添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容**（Mac 上第二步是**添加来源**），自动生成一份配置；想加进正在用的配置，就进入**代理**，点右上角的 ＋ 粘贴链接（Mac 上点 ＋ 后选**添加分享链接…**） |
| 小火箭导出的 `.conf` 文件 | 照[这里的步骤](/zh/guide/compatibility/shadowrocket#conf)导入，只导入节点 |
| 别家 App 的模块链接 | 粘贴到**添加模块** |

支持哪些协议，见[支持的协议](/zh/guide/protocols)。

## 模块

别家 App 的模块不用改：在 Clash 的[模块](/zh/guide/modules)页点**添加模块**，粘贴链接就能装。Clash 先看内容认格式，链接后缀不标准一般也没关系。

| 你的模块 | 能用的 | 会跳过的 |
| --- | --- | --- |
| Surge 模块（`.sgmodule`）、小火箭模块（`.module`） | 规则、重写、本地映射、脚本、HTTPS 解密的主机名（`[MITM]`）、`[Host]` 和面板 | 加节点（`[Proxy]`）、加策略组（`[Proxy Group]`）的部分 |
| Loon 插件（`.plugin`、`.lpx`） | 规则、复写、脚本和 HTTPS 解密的主机名；`[Argument]` 变成模块的**设置** | `[General]` 里只认一部分 |
| Stash 覆写（`.stoverride`） | 规则和规则集，`http` 下的 HTTPS 解密、重写和脚本，定时脚本；tiles 变成面板 | 加节点（`proxies`）的部分 |
| Quantumult X 资源（`.conf`、`.snippet`） | `[rewrite_local]`、`[mitm]`、`[filter_local]`、`[task_local]` 这几段 | `rewrite_remote`、`filter_remote` 指向的远程资源。`rewrite_remote` 里的链接可以一个个加成模块；`filter_remote` 里的规则列表加不成 |

不管哪种格式，DNS 脚本、规则脚本和换证书的写法都不会生效。跳过了哪几行、为什么，打开模块详情看**已跳过**。

iPhone、iPad 1.0.13 和 Mac 1.0.15 及以后能用模块；Apple TV 不支持。

## 远程请求如何标识 Clash

Clash 下载订阅时，默认这样报自己的名字（`User-Agent`）：

```http
User-Agent: clash.meta/1.19.35 Clash/v1.0.22.272 Darwin/25.0.0 iPhone18,2
```

开头的 `clash.meta/1.19.35` 是内核版本，写法和 mihomo 一样，机场据此给 Clash 返回 mihomo 格式的配置。后面依次是客户端的版本号和构建号、系统的 Darwin 版本（不是“iOS 26”这种系统版本号）和设备型号（比如 `iPhone18,2`）。`User-Agent` 里没有你的账户、设备名称和广告标识符。

想报别的名字：

- **只改某一份配置里面的下载**：在这份配置页的 **全局配置 › 下载时的 UA** 里填，下载里面的节点链接、规则集时就用它。订阅链接本身用下面的“下载身份”。
- **机场只认特定 App**：到 **更多 › 客户端设置 › 下载身份 › 链接兼容性** 换成 FlClash 或 Clash Verge；Apple TV 在 **更多 › User-Agent**。只有 Clash、FlClash、Clash Verge 三个选项，不能自己填。

## 常见问答

### Shadowrocket 小火箭的远程配置可以继续使用吗？

把小火箭里的订阅链接直接加到 Clash 就行，mihomo 格式和 Base64 节点列表都认。小火箭的模块粘贴链接就能导入；自己写的规则和 App 设置，要在 Clash 里重新弄一遍。详见[Shadowrocket 兼容说明](/zh/guide/compatibility/shadowrocket)。

### 服务商提供的配置地址可以继续使用吗？

机场给的是 mihomo 格式或 Base64 节点列表，都能直接用。有的机场按 App 名字决定给什么格式，订阅加不上时，把[下载身份](#远程请求如何标识-clash)换成 FlClash 或 Clash Verge 再试。

### 可以继续使用同一台服务器吗？

能，只要它用的协议 Clash 支持，需要的参数也都对得上。

### 单条 `ss://` 链接或 Base64 节点列表怎么用？

粘贴到**添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容**（Mac 上第二步是**添加来源**），一次贴多条也行，Clash 会自动生成一份配置，默认套用默认规则。不支持的节点会跳过，并提示跳过了几个。想加进正在用的配置，就进入**代理**，点右上角的 ＋ 粘贴链接（Mac 上点 ＋ 后选**添加分享链接…**）。

iPhone、iPad 上点了**用自建节点**，要是先看到一列节点，拉到最下面点**创建节点**，再选**文件**。

### 提到这些品牌是否代表存在合作关系？

这些品牌名称仅用于说明配置与协议兼容性。Clash 客户端（[`ProjectClash/Clash-Client`](https://github.com/ProjectClash/Clash-Client)）
和支撑它的内核 Clash Core（[`ProjectClash/Clash`](https://github.com/ProjectClash/Clash)），都由独立团队 ProjectClash 开发和维护。

认准 [App Store](https://apps.apple.com/app/id6794257189) 上的官方正版 Clash：正式版只在 App Store 上架，iPhone / iPad / Mac /
Apple TV 全原生、全开源、全免费，内核基于 mihomo、sing-tun 等开源项目。

我们不是 Dreamacro 的 Clash（`Dreamacro/clash`），更不是 Fndroid 的 Clash for Windows（`Fndroid/clash_for_windows_pkg`），
这俩 2023 年 11 月都删库了。我们 2026 年 8 月才在 App Store 上架，和这两位作者都没有隶属关系，
未曾爱过。

Clash 经典的配置还是那套，规则还是那些。
