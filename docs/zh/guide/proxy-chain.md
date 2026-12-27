---
title: 链式代理怎么配
description: 让住宅 IP 借道机场节点出门：在 Clash 里新建一条链式代理，三步配好，看一眼首页的出口 IP 就知道成没成。
keywords:
  - Clash 链式代理
  - 前置代理
  - dialer-proxy
  - 住宅 IP
  - 落地节点
---

# 链式代理怎么配

链式代理就是让一个节点借道另一个节点出门。
最常见的用法：住宅 IP 直连不稳，就让它先走机场节点。
网站看到的是你的住宅 IP，速度和稳定性靠机场节点撑着。

```text
本机 → 前置节点（机场节点） → 出口节点（住宅 IP） → 目标网站
```

::: info 要求
iPhone、iPad 和 Mac 上的 Clash 1.0.19 及以后。Apple TV 上不能新建链式代理。
:::

## 先把出口节点加进来

正在用的配置按「原始配置」运行的话（导入的配置文件一般都是），不用看这几步，直接看下面[用原始配置的话](#用原始配置的话)。

机场订阅已经在 Clash 里，前置节点就有了。出口节点（比如住宅 IP）要自己加：

1. 进入「代理」，点右上角的 ＋。
2. 有 `socks5://`、`vless://` 这类链接就直接粘贴；卖家只给了地址、端口、账号密码的，点「新建节点」填上。Mac 上点 ＋ 后选「添加分享链接…」或「新建节点…」。

## 三步配好

### 1. 新建链式代理

进入「代理」，点右上角的 ＋，选「新建链式代理」。
Mac 上在「代理」页点右上角的 ＋，选「新建链式代理…」。

<figure class="guide-steps">
  <img src="/screenshots/guide/chain-1a-zh.webp" alt="“代理”页，右上角的 ＋" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/chain-1b-zh.webp" alt="“添加节点”里的“新建链式代理”" width="681" height="940" loading="lazy">
  <span>点“代理”页右上角的 ＋</span>
  <span>选“新建链式代理”</span>
</figure>

### 2. 选好前后两个节点

「前置节点」选机场节点，「出口节点」选住宅 IP，点「完成」（Mac 上是「添加」）。
名字可以不填，Clash 会叫它「前置节点 → 出口节点」。

如果弹出「……要经过……里的节点才能用」，点「加进来」。

::: tip 出口那一栏选不了住宅 IP？
这一栏只能选节点库里的节点，已经设过前置代理的也不能选。

- 给它设过前置代理：它已经是一条链了，直接在策略组里选它就行。
- 它是加在原始配置里面的：改用下面[用原始配置的话](#用原始配置的话)的做法。
:::

<figure class="guide-steps">
  <img src="/screenshots/guide/chain-2a-zh.webp" alt="新建链式代理，已选好前置节点，正在选出口节点" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/chain-2b-zh.webp" alt="前置节点和出口节点都选好了，右上角的“完成”" width="681" height="940" loading="lazy">
  <span>前置选机场节点，出口选住宅 IP</span>
  <span>两个都选好，点“完成”</span>
</figure>

### 3. 用上这条链

回到「代理」，在策略组里点这条链。它和普通节点一样选。
连上后看首页的「出口 IP」：显示的是住宅 IP 的地址，就成了。

<figure class="guide-steps">
  <img src="/screenshots/guide/chain-3a-zh.webp" alt="策略组里选中这条链式代理" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/chain-3b-zh.webp" alt="已连接的首页，出口 IP 显示住宅 IP 的地址" width="681" height="940" loading="lazy">
  <span>在策略组里点这条链</span>
  <span>首页的出口 IP 变成住宅 IP</span>
</figure>

机场订阅更新以后，前置节点的名字没变，这条链就照常能用。改名或没了，Clash 会提示，重新选一个就行。

## 前置节点怎么选

- 选机场里延迟低、稳定的节点。整条链的延迟是两段加起来的，离住宅 IP 近的机场节点通常更快。
- 出口节点用 SOCKS5、HTTP、Shadowsocks、Trojan 这类最稳。Hysteria2、TUIC、WireGuard 这类走 UDP 的，以及带 Reality、ShadowTLS 伪装的，当出口容易连不上。这是 mihomo 文档的建议。

## 为什么不用「流量隧道」

「流量隧道」是把本机的一个端口转发到某个地址，不是链式代理。
mihomo 也已经弃用 relay 分组，链式连接一律用前置代理（`dialer-proxy`）。
旧配置里有 relay 分组的话，Clash 会提示你到「链式代理」里处理。

## 用原始配置的话

配置按「原始配置」运行时，直接给出口节点设前置代理。

出口节点还没加的，先进入「代理」，点 ＋，选「新建节点」填上。Mac 上点 ＋ 后选「新建节点…」，再在打开的页面里点「新建节点」。

1. 点底栏的「配置」，再点这份配置右边的 ⓘ。
2. 点「出站代理」，再点要设的节点。
3. 在「路由」里点「前置代理」，选一个节点或分组，点「保存」。

iPad 上在侧栏点「配置」。Mac 上在侧栏点「配置」，点配置名，再进「出站代理」。
用订阅链接加的配置，改完以后不再随订阅自动更新。

## 用 YAML 写

`dialer-proxy` 写在出口节点上，值填前置节点或分组的名字：

```yaml
proxies:
  - name: 住宅 IP
    type: socks5
    server: residential.example.com
    port: 1080
    username: YOUR_USER
    password: YOUR_PASSWORD
    dialer-proxy: 机场节点
```

完整写法见[链式连接](/zh/guide/config/outbound/dialer-proxy)。
