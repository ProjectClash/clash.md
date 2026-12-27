---
title: NaiveProxy
description: 在 Clash 里添加 NaiveProxy 节点：粘贴 naive+https 链接、添加订阅、导入 sing-box 配置或手动填写，以及哪些选项不支持。
---

# NaiveProxy

用 Chrome 的网络组件连接的 HTTPS 代理。填上地址、用户名和密码就能用。

1.0.22 起支持：iPhone 和 iPad 从 1.0.22 (269) 起，Mac 从 1.0.22 (222) 起，Apple TV 从 1.0.22 (90) 起。

## 怎么加进来 {#add}

### 有链接：直接粘贴 {#link}

进入“代理”，点右上角的 ＋，粘贴链接。Mac 上点 ＋ 后选“添加分享链接…”。这几种都认：

```text
naive+https://用户名:密码@proxy.example.com:443#名字
naive+quic://用户名:密码@proxy.example.com:443#名字
```

- `naive+quic://` 会自动打开“使用 QUIC”；`naive://` 当成 `naive+https://`。
- 点 ＋ 后没有粘贴链接的地方，说明这份配置按“原始配置”运行：先到“配置”页的“节点库”里粘贴链接，再回到“代理”，
  点 ＋，选“从节点库选择…”。Mac 上再点一次 ＋ › “添加分享链接…”，就能看到它。
- 没写端口，就用 443。
- 用户名或密码里有 `@`、`:`、`/` 这类符号，要先转成 `%40`、`%3A`、`%2F`。

### 有订阅链接：照常添加 {#subscription}

订阅里有 NaiveProxy 节点，和别的订阅一样加就行，放进
[代理集合](/zh/guide/config/proxy-providers)也能用。有一条 NaiveProxy 链接写错了，只跳过那一条，
别的节点照常用。

### 有 sing-box 配置：整份导入 {#sing-box}

把整份配置粘贴到**添加配置（＋） › 用自建节点 › 文件 › 粘贴配置内容**（Mac 上第二步是**添加来源**），
就会生成一份配置。QUIC、UDP over TCP、请求头、CA 证书和 ECH 都会带过来。
iPhone、iPad 上要是先看到一列节点，拉到最下面点**创建节点**，再选**文件**。

- 不用删 `dns`、`route` 这些段。有注释（`//` 或 `#`）的话，先删掉，带着注释导不进来。
- Apple TV 上用链接添加时，“规则”选“默认规则”或“懒人规则”；选“配置自带规则”，里面会没有节点。

手里只有 NaiveProxy 那一段，就套成这样再粘贴：

```json
{
  "outbounds": [
    {
      "type": "naive",
      "tag": "Node",
      "server": "proxy.example.com",
      "server_port": 443,
      "username": "YOUR_USERNAME",
      "password": "YOUR_PASSWORD",
      "tls": { "enabled": true, "server_name": "proxy.example.com" }
    }
  ]
}
```

### 只有地址和密码：手动填 {#manual}

1. 进入“代理”，点右上角的 ＋，选“新建节点”。Mac 上点 ＋ 后选“新建节点…”。
2. “代理类型”选 **NaiveProxy**。
3. 填名称、服务器地址、用户名和密码。端口已经填好 443，不一样再改。
4. 点“保存”。

## 要不要打开这些 {#options}

- **使用 QUIC**：服务器开了 HTTP/3 才打开，不确定就关着。
- **UDP 走 TCP**：服务器用 sing-box 或 mihomo 搭建才能用。关着时，游戏、通话这类 UDP 流量不走这个节点，
  网页会不会漏出去，见 [UDP 兜底](/zh/guide/udp-fallback)。
- **SNI**（在“TLS”里）：服务器地址填的是 IP 时，这里填证书上的域名。
- **CA 证书**（在“TLS”里）：服务器证书是自建 CA 签发的才要填，连同 BEGIN 和 END 两行一起粘贴。

## 不支持的选项 {#unsupported}

| 选项 | 写了会怎样 |
| --- | --- |
| 跳过证书校验 `skip-cert-verify` | 不起作用，证书照样校验。用自己的 CA，就填 `ca` |
| 证书指纹 `fingerprint` | 这个节点连不上，删掉就好 |
| 客户端证书 `certificate`、`private-key` | 这个节点连不上，删掉就好 |
| REALITY `reality-opts` | 这个节点连不上，删掉就好 |
| 明文 HTTP `protocol: http` | 这个节点连不上，改成 `https` 或 `quic` |
| `insecure-concurrency`、`idle-timeout`、`tunnel-timeout` | 不起作用，节点照常连 |

`tls`、`alpn`、`client-fingerprint` 和 `smux` 都不用写。

## 连不上时 {#troubleshooting}

- **提示证书有效期太长**：换一张 90 天以内的。现在最长能用 200 天的，2027 年 3 月 15 日起签发的
  最长 100 天，自建 CA 签发的也一样。
- **提示检查 TLS 设置**：看证书上的域名和 SNI 是不是一样、证书过没过期。打开了 QUIC 就先关掉
  再测，提示会更具体。
- **提示没有按 NaiveProxy 应答**：检查地址、用户名和密码，也可能是服务器没装好 NaiveProxy。
- **填了密码还是被拒**：看看用户名是不是空着。没有用户名，密码不会用上。
- **换个端口试试**：25、6000、10080 这类端口，Chrome 的网络组件不让连，服务器要换一个端口。

## 节点示例

将以下节点合并到配置的 `proxies` 列表。替换示例地址和凭据；`Node` 可改名，但策略组中的引用必须同步。

写法和 mihomo 1.19.36 一样，照 mihomo 教程写的 NaiveProxy 节点，拿过来就能用。需要 iPhone 和
iPad 1.0.22 (272)、Mac 1.0.22 (225)、Apple TV 1.0.22 (92) 或更新的版本。

```yaml
proxies:
  - name: Node
    type: naive
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    # 下面几行按需要用，去掉行首的 # 就生效
    #protocol: quic # naive+quic:// 的节点
    #udp: true # UDP 走 TCP，这三行一起写
    #udp-over-tcp: true
    #udp-over-tcp-version: 2
    #extra-headers: "X-Name: value\r\nX-Other: value" # 额外的请求头
```

## 协议字段

| 字段 | 填写方式 |
| --- | --- |
| `username` / `password` | 服务器提供的用户名和密码，要一起填。 |
| `sni` | 证书上的域名；不写就用 `server`。 |
| `protocol` | 默认 `https`，走 HTTP/2；`quic` 走 HTTP/3。 |
| `congestion-controller` | QUIC 的拥塞控制：`bbr`、`bbr2`、`cubic` 或 `reno`；不写就自动选。只在 `protocol: quic` 时有用。这一项只有 Clash 有，别的 mihomo 客户端不认。 |
| `udp` / `udp-over-tcp` | 都设为 true，UDP 才走这个节点；服务器要用 sing-box 或 mihomo 搭建。 |
| `udp-over-tcp-version` | `1` 或 `2`。不写时 Clash 用 2，mihomo 用 1。 |
| `extra-headers` | 额外的请求头，每条写成 `Name: value`，中间用 `\r\n` 隔开。不能写 `Host`、`Padding`、`Proxy-Authorization`，名字也不能以 `-` 开头。App 里在“更多字段”。 |
| `ca` | 自建 CA 的证书正文（PEM），不能填文件路径；不写就用系统证书。 |
| `ech-opts` | 服务器支持 ECH 时填，写法见 [TLS 配置](./tls#ech-与其他-tls-包装)。 |

### 以前的写法 {#older-spelling}

用 `quic: true` 或 `headers` 列表写的节点照样能用，不用改。两种写法都有时，以 `protocol` 和
`extra-headers` 为准。

[如何加入策略组与规则](../proxies#完整配置示例) · [通用字段](../proxies#通用字段) · [TLS 配置](./tls)
