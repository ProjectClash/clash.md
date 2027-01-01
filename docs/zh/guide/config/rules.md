---
title: 路由规则
---

# 路由规则

每条规则由“类型、条件、出口”组成。先定义 `Proxy` 节点或组，再使用下面的规则。示例让 `example.com` 及其子域走代理、指定内网地址直连、拒绝其余 UDP 443，最后将剩余流量直连。

```yaml
rules:
  - DOMAIN-SUFFIX,example.com,Proxy
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - AND,((NETWORK,UDP),(DST-PORT,443)),REJECT
  - MATCH,DIRECT
```

## 顺序和出口

从上到下匹配，所以 `example.com` 的规则优先于后面的 UDP 443 规则。把更具体的条件放前面，`MATCH` 放最后。出口可写节点名、组名、`DIRECT` 或 `REJECT`。想让其余流量都走代理，把最后一行改为 `MATCH,Proxy`。

## 常用匹配条件

| 类型 | 示例条件 | 匹配范围 |
| --- | --- | --- |
| `DOMAIN` | `www.example.com` | 完整域名 |
| `DOMAIN-SUFFIX` | `example.com` | 域名本身和其子域 |
| `DOMAIN-KEYWORD` | `example` | 域名中出现的文字 |
| `DOMAIN-WILDCARD` | `*.example.com` | `*` / `?` 通配模式 |
| `DOMAIN-REGEX` | `^api[0-9]+\.example\.com$` | 正则表达式 |
| `IP-CIDR` / `IP-CIDR6` | `192.0.2.0/24` / `2001:db8::/32` | 目标 IP 网段 |
| `GEOIP` / `IP-ASN` | `CN` / `13335` | IP 地区或自治系统，需要相应数据 |
| `GEOSITE` | `category-ads-all` | 域名数据集中的分类，需有该分类数据 |
| `DST-PORT` / `SRC-PORT` | `443` / `10000-20000` | 目标或来源端口 |
| `NETWORK` | `TCP` / `UDP` | 连接传输类型 |
| `SUBNET` | `SSID:Home` | 正连着的 Wi-Fi，见[按 SSID 分流](#route-by-ssid) |
| `RULE-SET` | `Work` | 引用[规则集](./rule-providers) |
| `SUB-RULE` | `(NETWORK,UDP),UDP-Traffic` | 进入[子规则](./sub-rules) |

`no-resolve` 放在目标 IP 规则末尾，表示不要为了这条规则额外解析域名；已有 IP 信息仍可参与匹配。它不会关闭整个 DNS。

端口最大是 65535。从 1.0.23 起，端口规则写超了，比如 `DST-PORT,20000-70000,Proxy`，
整份配置会加载不了；以前不报错，但匹配的是别的端口。规则集里写超的，只跳过那一条。

## 组合条件与来源信息

`AND` 要求全部子条件满足，`OR` 任一满足，`NOT` 取反。子条件中不写出口，出口统一放在末尾，例如 `AND,((NETWORK,UDP),(DST-PORT,443)),REJECT`。

`SRC-IP-CIDR`、`SRC-GEOIP`、`SRC-IP-ASN` 匹配来源地址；`IN-NAME`、`IN-TYPE`、`IN-PORT`、`IN-USER` 匹配入站信息。这些信息取决于连接的实际入口，不能用来代替应用身份。按进程匹配的三平台差异见下方。

## 按 SSID 分流 {#route-by-ssid}

想在某个 Wi-Fi 下换一种走法，用 `SUBNET` 规则。下面的例子里，连着 `Home` 时 `example.com` 直连，在其他网络下走 `Proxy`。把 `Home` 换成你的 Wi-Fi 名称。

```yaml
rules:
  - AND,((DOMAIN-SUFFIX,example.com),(SUBNET,SSID:Home)),DIRECT
  - DOMAIN-SUFFIX,example.com,Proxy
  - MATCH,DIRECT
```

| 写法 | 什么时候匹配 |
| --- | --- |
| `SUBNET,SSID:Home` | 正连着名叫 `Home` 的 Wi-Fi，区分大小写 |
| `SUBNET,SSID:Office*` | 名称符合通配：`*` 代表任意长的一段，`?` 代表一个英文字母、数字或符号 |
| `SUBNET,BSSID:00:11:22:33:44:55` | 正连着这个接入点，不区分大小写，也能用通配 |
| `SUBNET,Home` | 简写：名称、BSSID 或路由器的 IP 地址正好是它 |

| 平台 | 按 SSID 分流 |
| --- | --- |
| iPhone 与 iPad | 现在不支持，`SSID:` 和 `BSSID:` 不会匹配 |
| Mac | 测试版已有，1.0.23 (229) 起。系统请求定位权限时点“允许”：有这项权限，macOS 才提供 Wi-Fi 名称。Clash 不读取你的位置 |
| Apple TV | 不支持，系统不提供 Wi-Fi 名称。可以改成匹配路由器地址，例如 `SUBNET,ROUTER:192.168.1.1`；其他网络的路由器地址相同时，也会匹配 |

- 换了 Wi-Fi，规则自动跟着变，只影响新的连接。刚连上、还没读到名称时，`SSID:` 规则先不匹配。
- `NOT,((SUBNET,SSID:Home))` 的意思是“没连着 `Home`”。读不到名称时也算没连着，所以它在 iPhone、iPad、Apple TV 和没允许定位的 Mac 上总是匹配。
- 在 Mac 上点了“不允许”？到“系统设置 › 隐私与安全性 › 定位服务”里打开 Clash。打开之前，`SSID:` 和 `BSSID:` 不会匹配，其他规则照常。
- 在 Mac 上要让 Clash 开着，关掉窗口没关系。选了“退出（保留 VPN）”，几秒后 `SSID:` 和 `BSSID:` 就不匹配了，重新打开 Clash 就好。
- 名称里有逗号，就用 `?` 代替逗号；写在 `AND`、`OR`、`NOT` 里时，括号也这样代替。
- 几个接入点共用一个名称时，用 `SSID:`。在它们之间切换，系统不一定会通知 Clash，`BSSID:` 可能还停在上一个。
- Stash 的 `ssid-policy`、Quantumult X 的 `ssid=` 策略在这里不起作用，改写成上面的规则就行。

这些规则也能写进[规则集](./rule-providers)、[子规则](./sub-rules)和[模块](/zh/guide/modules#编写模块)。想按 SSID 换 DNS 服务器，见[按 SSID 选 DNS](./dns#choose-dns-by-ssid)。

## 按进程分流

**macOS 支持进程名、进程路径和 UID 分流**，但部分连接可能无法取得对应进程信息。

iOS/iPadOS 和 tvOS 无法可靠地按这些进程身份分流，请改用目标域名、IP、端口或网络类型。
进程正则或通配规则仍可能匹配空身份，不要用 `.*` 或 `*` 来判断已经识别到应用。
这些平台会移除不支持的 UID 规则；包含 UID 条件的逻辑规则也可能整条移除。

App 签名和 Team ID 不能用于此处的规则匹配。

规则资源见[规则集](./rule-providers)，规则分组见[子规则](./sub-rules)。

<ConfigFieldMatrix lang="zh" category="rules" />

参考：[mihomo](https://wiki.metacubex.one/config/rules/).
