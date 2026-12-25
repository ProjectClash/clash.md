---
title: UDP 兜底怎么选
description: 节点不支持 UDP 时，网页和 App 的一部分流量会绕过代理，带着你自己的 IP 出去。打开 UDP 兜底，选一档就堵上。
keywords:
  - Clash UDP 兜底
  - QUIC 泄漏
  - 拒绝 QUIC
  - IP 泄漏
  - 节点不支持 UDP
---

# UDP 兜底怎么选

节点不支持 UDP 时，一部分流量会绕过代理，带着你自己的 IP 出去。
打开 ChatGPT、Claude 这类网站时尤其要当心：它们会用到 QUIC，对方可能看到你的真实 IP。
Clash 的 UDP 兜底就是用来堵这个口子的。它默认关着，要你自己打开。

::: info 要求
iPhone、iPad 和 Mac 上的 Clash。Apple TV 上没有这一项。
:::

## 什么时候会漏

只有你选的节点不支持 UDP 时才会漏：

- HTTP、HTTPS 节点：一律不支持。
- NaiveProxy 节点：没打开“UDP 走 TCP”的不支持。
- Shadowsocks、VMess、Trojan 这类节点：没打开 UDP 的不支持。点开节点详情，看 UDP 那一项开没开。

这时网页和 App 用的 QUIC 会绕过代理直连。
我们看过一次真机日志：漏出去的 UDP 八成多是 443 端口的 QUIC。

Hysteria2、TUIC 和打开了 UDP 的节点不会漏，UDP 兜底对它们也不起作用。

## 怎么看出来

有下面任何一种情况，多半就是漏了：

- 首页的「出口 IP」偶尔显示你自己的地址，手动刷新又对了。
- 日志里出现 UDP 开头、以 `doesn't match any rule using DIRECT` 结尾的行，比如：

```text
[UDP] 192.0.2.10:52814 --> www.example.com:443 doesn't match any rule using DIRECT
```

## 选哪一档

| 选项 | 结果 |
|---|---|
| **拒绝 QUIC** | 大多数人选这个。网页会自动改走代理。电话、FaceTime、游戏不受影响，但还是会露出你的真实 IP。 |
| 拒绝 443 与 80 上的 QUIC | 和上一档一样，再多堵一个少见的端口。 |
| 拒绝所有走不了代理的 UDP | 走不了代理的 UDP 都不再漏。但节点不支持 UDP 时，电话和游戏会不通。 |
| 关闭 | 默认。按你的配置原样跑。 |

## 在哪设

- **iPhone、iPad**：更多 › 客户端设置 › UDP 兜底。
- **Mac**：点侧栏的「更多」（⌘,），再点客户端设置 › UDP 兜底。
- **Apple TV**：没有这一项。

<figure class="guide-steps">
  <img src="/screenshots/guide/udp-1a-zh.webp" alt="“更多”页里的“客户端设置”" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/udp-1b-zh.webp" alt="“客户端设置”页里的“UDP 兜底”，现在是“关闭”" width="681" height="940" loading="lazy">
  <span>在“更多”里点“客户端设置”</span>
  <span>点“UDP 兜底”</span>
</figure>

选好就生效，所有配置都会用这一档。

<figure class="guide-steps">
  <img src="/screenshots/guide/udp-2a-zh.webp" alt="“UDP 兜底”页，“拒绝 QUIC”已打勾" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/udp-2b-zh.webp" alt="“客户端设置”页，“UDP 兜底”右边显示“拒绝 QUIC”" width="681" height="940" loading="lazy">
  <span>点“拒绝 QUIC”</span>
  <span>右边显示“拒绝 QUIC”就成了</span>
</figure>

## 最省事的办法

换一个支持 UDP 的节点，比如 Hysteria2、TUIC，或者打开了 UDP 的节点，问题自然就没了。
