---
title: Clash 配置最佳实践
description: 面向普通用户的 Clash 配置指南：说明 iOS 为什么应优先使用 MRS 规则集，并介绍官网三份社区模板的选择、导入与验证。
keywords: [Clash 最佳配置, MRS 规则集, iOS 内存不足, mihomo YAML 模板, Clash Core Profile, Clash 配置模板]
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: 选择并导入 Clash 配置模板
  description: 选择适合的社区模板，填写可信订阅地址，导入 Clash，并验证 DNS、规则命中与实际出口。
  inLanguage: zh-CN
  step:
    - "@type": HowToStep
      position: 1
      name: 选择配置模板
      text: 单机场选择地区分类版或服务分类版，两个机场选择双机场地区分类版。
    - "@type": HowToStep
      position: 2
      name: 下载并导入
      text: 把 YAML 文件下载到本地，再导入 Clash。
    - "@type": HowToStep
      position: 3
      name: 填写订阅地址
      text: 打开这份配置的“代理集合 › Primary-VPS › 链接”，粘贴自己的订阅链接。
    - "@type": HowToStep
      position: 4
      name: 保存并启用
      text: 保存文件，选中这份配置，再从首页连接。
    - "@type": HowToStep
      position: 5
      name: 验证实际效果
      text: 检查 DNS、WebRTC、规则命中和实际出口；换了节点或网络要重新测。
    - "@type": HowToStep
      position: 6
      name: 保护敏感信息
      text: 更新前备份，分享前删掉订阅链接、账号、密钥和日志。
head:
  - - link
    - rel: canonical
      href: https://clash.md/zh/guide/config/best-practice
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/config/best-practice
---

# 配置最佳实践

<MrsGuidance lang="zh" />

不用先搞懂每个配置项。先用一份靠谱的配置跑起来，再按需要慢慢改。

## 从一份可信配置开始

手上已经有订阅链接或 mihomo 配置文件的话，照这样开始：

1. 加一份你信得过的配置。
2. 用**规则模式**，日常选线路交给策略组。
3. 第一次连上后，看看 DNS、规则命中和实际出口对不对。
4. 改动或更新前先备份；公开求助时，把订阅链接、用户名、密码和密钥藏好。

机场订阅直接加到 Clash 最省心，默认用里面的节点配默认规则，不用再套一层“优化模板”。

下面三份社区模板都是**完整配置**，你的订阅会作为节点来源放进去，所以别把它们粘进另一份配置里。想自己管规则，或者想把几个机场的节点放在一起用，就用它们，或者用后面的[最小模板](#想自己维护-一份最小模板)。

## 三个社区模板怎么选

三份模板用的是同一套 DNS 和国内直连规则，区别只在用几个机场、策略组怎么分。模板里没有预填订阅链接。

| 模板 | 订阅数量 | 适合谁 | 下载 |
| --- | ---: | --- | --- |
| 单机场地区分类版 | 1 | 想按美国、新加坡、香港、日本、台湾、欧洲等地区挑线路 | <a href="/configs/region-single-provider.yaml" download>下载 YAML</a> |
| 双机场地区分类版 | 2 | 主力加备用两个机场，同一地区一边挂了自动切到另一边 | <a href="/configs/region-dual-provider.yaml" download>下载 YAML</a> |
| 单机场服务分类版 | 1 | 想让 YouTube、Netflix、GPT、Telegram 这些服务各走各的地区或线路 | <a href="/configs/service-single-provider.yaml" download>下载 YAML</a> |

第一次接触 YAML，先用**单机场地区分类版**。真有两个订阅再用双机场版；真想让不同服务走不同地区，再用服务分类版。

::: warning 这些是社区模板
模板来自社区公开分享，Clash 官方不为里面的第三方 DNS、图标、规则集或订阅服务背书。远程内容可能会变，实际效果也会随机场、自建节点、网络和系统不同。先备份现有配置，只填你自己选的、信得过的订阅链接。
:::

::: tip 换配置后 DNS 测试不对？
先确认 Clash 已经连上，然后到 **更多 › DNS 查询**，依次点**清空 DNS 缓存**和**清空 Fake-IP 缓存**，保持当前配置运行，再测一次 DNS 泄漏。

不清的话，旧配置留下的缓存会让测试结果不准，刚从别的配置换过来时最常见。没连上时用不了这两个按钮。
:::

模板里的 `mixed-port`、`tun`、`external-controller` 这些不用改；别打开 `allow-lan`，也别把控制器开放到局域网，免得局域网里的其他设备连进来。详见[安全边界](/zh/guide/config/security)。

## 第一次使用：照着做

::: tip 只有一个机场，想快点用上？
不用下载模板。复制机场给你的订阅链接，在 Clash 的**配置**页点右上角的 ＋，选**粘贴链接**，再点输入框右边的粘贴按钮就行。Mac 上直接贴到**添加配置**卡片里。
:::

想用上面的模板，照这五步：

1. 从上表下载需要的 `.yaml` 文件。别从浏览器预览里复制片段。
2. 在 Clash 的**配置**页点右上角的 ＋，选**导入文件**，选刚下载的那个，一般在**下载**文件夹里。Mac 上在**添加配置**卡片里导入。
3. 把机场给你的订阅链接填进去：
   - iPhone、iPad：回到**配置**页，点这份配置右边的 ⓘ，往下滑，依次点**代理集合 › Primary-VPS**，再点**类型**下面那行**链接**。粘贴，点**保存**。
   - Mac：单击这份配置，依次打开**代理集合 › Primary-VPS**，粘贴到**链接**里，按回车。

   双机场版还要打开 `Backup-VPS`，把另一个机场的链接也这样填上。
4. 回到配置列表。iPhone、iPad 上，名字下面写着有几个节点，就是填对了。这份配置前面没打勾的话，点它一下，然后在**首页**点**启动**。第一次要下载节点、规则集和图标，会比平时慢一点。
5. 打开**代理**（iPhone、iPad 上在**首页**里），看看节点都在，再检查 DNS、规则命中和实际出口。一个节点都没有，先看链接有没有贴全，再看代理集合和规则集的状态，别反复重连。

习惯改源码的，也可以在**编辑源码**里把链接粘到 `url` 后面的英文双引号里。双引号别删，不然链接可能被截断。

订阅链接通常跟密码一样要紧：别人拿到，就能用你的流量。截图、发群、提 Issue 或分享配置前，把整条订阅链接删掉。

## 三个模板实际怎么分流

一句话：国内直连，其余走代理。从上往下，先命中哪条就按哪条走：

1. 局域网和本机地址：直连。
2. Apple 推送：走单独一组，能自动切换线路；GitHub 和模板列出的海外服务：按模板设好的走。
3. 命中广告和隐私规则的：直接拒绝连接。
4. 国内网站和 IP：直连。
5. 剩下的：交给 `PROXY-Gate` 走代理。

目标是**尽量**让国内流量直连，不保证每一个都直连。新的国内网站还没被规则收录前，可能先走代理。

模板背后约有 20 万条规则（社区发布者估算），但规则多不代表更准，以 Clash 里实际命中的记录为准。

## 策略组怎么选

- `PROXY-Gate`：没单独指定的流量都从这里出去。切成 `DIRECT`，这些流量就全直连了，别把它当成“网络不好就切一下”的开关。
- `Apple Push`：管推送通知，和 `PROXY-Gate` 互不影响。它会在代理和 `DIRECT` 之间自动挑能用的，但有些推送故障测不出来。
- `US-Auto`、`SG-Auto` 这些地区 Auto：在这个地区的节点里定期测速、自动挑一台，不固定某一台。节点名字里没有地区关键词的，不会进这些组。
- `Global-Manual`，或双机场版的 `Primary-Manual`、`Backup-Manual`：想固定用某个节点，就在这里选。双机场版的地区 Fallback 会按顺序挑能用的地区组，一个挂了切下一个。
- 服务分类版里 YouTube、Netflix、GPT、Telegram 这些组各管各的。比如 GPT 选 `US-Auto`、Netflix 选 `SG-Auto`，之后再切 `PROXY-Gate` 也不影响它们。想让某个服务固定走一个节点：先在 `PROXY-Gate → Global-Manual` 里选中节点，再让这个服务选 `PROXY-Gate`。

## DNS、WebRTC 与自建 VPS

社区发布者用 8 个不同机场测过，没看到 DNS 或 WebRTC 泄漏，策略组也都正常。但这只是他那套设备、网络、节点和测法下的结果，**不保证你的环境也一样**。换了网络、节点、浏览器或 DNS，都要重新测。

自建 VPS 要格外小心：节点服务器用的是域名的话，解析它的 DNS 和解析结果都可能意外变化。遇到这种情况：

1. 先别用社区模板，确认自建 VPS 原来那份简单配置能稳定连上。
2. 别随手多加几个公共 DNS 碰运气。先弄清节点域名是哪个 DNS 在解析，再只为它设一条你信得过的精确规则。
3. Wi-Fi 和蜂窝网络分开测；换节点后再查一遍 DNS、WebRTC 和实际出口。
4. 弄不清 DNS 怎么走的话，继续用原来的配置或下面的最小模板，别拿这三份模板跑敏感流量。

用模板，也就是信任这些服务：第三方 DNS、GitHub 和 clash.md 上的规则集、CDN 上的策略组图标。想知道具体地址，导入前打开 YAML 看一眼。

## 想自己维护：一份最小模板

用不着地区分类、服务分类和约 20 万条远程规则的话，这份小模板更好看懂、好排错、好长期维护。

```yaml
# 常规设置
mode: rule
log-level: warning
ipv6: true
unified-delay: true
tcp-concurrent: true

# 记住你手动选的节点和 Fake IP 映射
profile:
  store-selected: true
  store-fake-ip: true

# DNS：用 Fake IP，局域网和 .local 域名除外
dns:
  enable: true
  ipv6: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  use-hosts: true
  fake-ip-filter:
    - "+.lan"
    - "+.local"

# 节点来源：填机场订阅链接，或完整 mihomo 配置的链接
proxy-providers:
  provider-a:
    type: http
    url: "https://example.com/profile-a.yaml"
    path: ./providers/provider-a.yaml
    interval: 21600
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 600
      lazy: true
    override:
      additional-prefix: "[A] "

  provider-b:
    type: http
    url: "https://example.com/profile-b.yaml"
    path: ./providers/provider-b.yaml
    interval: 21600
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 600
      lazy: true
    override:
      additional-prefix: "[B] "

  provider-c:
    type: http
    url: "https://example.com/profile-c.yaml"
    path: ./providers/provider-c.yaml
    interval: 21600
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 600
      lazy: true
    override:
      additional-prefix: "[C] "

proxy-groups:
  # 日常入口：可以手动选节点，也可以交给 AUTO。
  - name: PROXY
    type: select
    proxies:
      - AUTO
      - DIRECT
    use:
      - provider-a
      - provider-b
      - provider-c

  # 定期测速，自动挑延迟低的节点。
  - name: AUTO
    type: url-test
    use:
      - provider-a
      - provider-b
      - provider-c
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50

rules:
  # 局域网保持直连，其他连接交给 PROXY。
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR6,fc00::/7,DIRECT,no-resolve
  - MATCH,PROXY
```

## 按自己的情况替换

- 把三个示例链接换成你自己信得过的订阅链接或完整 mihomo 配置的链接。用不了三个，就删掉多余的，连同两个 `use` 列表里对应的名字。
- 每个节点来源的名字和 `path` 都要不一样，不然会互相覆盖。前缀可加可不加，加了能分清同名节点。
- `type: http` 别改成 `file`。
- 有 `lazy: true`，导入后不会马上把所有节点都测一遍，这是正常的。
- 健康检查会真的发请求。示例地址连不上时，换成你的网络和节点都能稳定访问的小文件或 `generate_204` 地址。
- 真需要时才加自定义 DNS。DNS 服务能看到你查了哪些网站，选你信得过、当前网络能用的。
- 自动选节点可以用 `url-test`、`fallback` 或 `load-balance`；`relay` 已经用不了了。
- 平时日志用 `warning` 就够；排查问题时临时改成 `info`，查完改回来。
- 别照抄 `allow-lan`、本地端口、监听器、外部控制器或跳过证书校验的写法，它们会让你的设备更容易被攻击，详见[安全边界](/zh/guide/config/security)。

## 不用写的：TUN 和控制器 {#为什么最小模板里没有-tun-和控制器}

虚拟网卡、路由、DNS 劫持、文件路径和缓存都由客户端管。所以最小模板没写 `mixed-port`、`allow-lan`、`external-controller`、TUN 设备名、严格进程模式和自定义 geodata 下载地址，你也不用加。

按进程分流只能在 Mac 上用；iPhone、iPad 和 Apple TV 请用域名、IP、端口或网络类型规则。

## 保存前检查

- YAML 没写错，能正常导入；节点和策略组的名字，和规则里写的一字不差。
- 最后一条规则兜底，比如 `MATCH,PROXY`。
- 公开仓库、截图和 Issue 里没有真实的订阅链接和密码。
- iPhone、iPad 和 Apple TV 上没有用按进程分流的规则。

想再细调，去看[完整字段参考](/zh/guide/config/)。
