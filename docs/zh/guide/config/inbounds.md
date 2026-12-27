---
title: 入站
---

# 入站

设备流量由 [TUN / Network Extension](./inbound) 接管。需要让支持 HTTP 或 SOCKS 的软件主动连接本地代理时，可额外配置代理端口。

## 本机代理端口

```yaml
mixed-port: 7890
allow-lan: false
bind-address: 127.0.0.1
```

在需要使用代理的软件中，填主机 `127.0.0.1`、端口 `7890`，选择 HTTP 或 SOCKS5。这里的地址表示同一台设备；并不是远程代理服务器地址。

| 字段 | 用途 |
| --- | --- |
| `port` | HTTP 代理端口 |
| `socks-port` | SOCKS 代理端口 |
| `mixed-port` | 同一端口接受 HTTP 和 SOCKS |
| `allow-lan` | 写 `true`，同一网络里的其他设备就能用这些端口；没设 `authentication` 时不用密码。见[下面](#allow-lan) |
| `bind-address` | 绑定地址；普通本机用途使用 `127.0.0.1` |
| `authentication` | 用户名密码列表，如 `["user:YOUR_PASSWORD"]` |
| `skip-auth-prefixes` | 允许指定来源网段跳过入口认证，仅按需使用 |
| `lan-allowed-ips` / `lan-disallowed-ips` | 允许或拒绝的来源 IP 网段列表 |

### 开放给局域网里的其他设备 {#allow-lan}

配置里写了 `allow-lan: true`，又没设 `authentication`，连上后，同一网络里的其他设备不用密码
就能用你的代理（`bind-address` 写成 `127.0.0.1` 的除外）。不需要先在 App 里允许。

- **关掉**：写 `allow-lan: false`，或者删掉这一行。
- **加密码**：写上 `authentication`，比如 `["user:YOUR_PASSWORD"]`。

也可以在 App 里改，下次连接时生效：

- **iPhone、iPad 与 Mac**：到 **更多 › 局域网共享** 的“配置端口”。“允许局域网”是这份配置
  自己的开关，只改这一份；没动过，就照配置写的来。用户名和密码在“代理账号”里加。
- **Apple TV**：到 **更多 › 局域网共享**。“允许局域网”管所有配置：关掉后，配置里写了
  `true` 也不开放；开着，就照各份配置写的来。

## 自定义 listeners

下面创建单独的本地 mixed 入口，使用独立端口避免与上面的 `7890` 冲突：

```yaml
listeners:
  - name: Local-Proxy
    type: mixed
    listen: 127.0.0.1
    port: 7891
    users:
      - username: user
        password: YOUR_PASSWORD
```

`name` 为入口名称，`type` 为监听协议，`listen` 是本地地址，`port` 是监听端口。`users` 是这个入口的认证信息。日常设备接管无需创建 listeners；自定义服务还需满足协议的证书、认证和系统监听条件。

### Mieru 监听 {#mieru}

从 1.0.23 起，`type: mieru` 的监听只接受带用户提示的客户端。mieru 3.30.1 及更早、
mihomo 1.19.23 及更早的客户端不带，会连不上，把它们更新一下就好。

`user-hint-is-mandatory` 开不开都一样了，可以删掉。你在 Clash 里用的 Mieru 节点不受影响。

## 平台说明与字段状态

`redir-port`、`tproxy-port` 与 Linux iptables 设置不在 Apple 版本生效。代理入口的 `authentication` 和 `allow-lan` 不统一保护 DNS 或控制器；详见[安全说明](./security)。

<ConfigFieldMatrix lang="zh" category="inbound" />

参考：[mihomo](https://wiki.metacubex.one/config/inbound/).
