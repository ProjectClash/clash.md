---
title: 日常使用
description: 理解 Clash 的 Profile、出站模式、策略组、节点与活动连接，并确认设置何时真正作用在新连接上。
keywords:
  - Clash日常使用
  - Clash Profile
  - Clash选择节点
  - Rule Global Direct
  - Clash活动连接
  - Clash设置生效
pageClass: clash-everyday-page
jsonLd:
  "@context": https://schema.org
  "@type": FAQPage
  mainEntity:
    - "@type": Question
      name: 规则、全局和直连模式有什么区别？
      acceptedAnswer:
        "@type": Answer
        text: 规则模式按你的配置决定每条连接走代理、直连还是拒绝；全局模式下，流量都走 GLOBAL 策略组里选中的线路；直连模式不走代理。
    - "@type": Question
      name: 为什么切换模式或节点后，出口没有立即变化？
      acceptedAnswer:
        "@type": Answer
        text: 已经开着的连接不会自己换路线，要等它断开或重新连接，才会用上新的模式或节点。
    - "@type": Question
      name: 如何确认 Clash 的新设置已经生效？
      acceptedAnswer:
        "@type": Answer
        text: 先看配置、出站模式和策略组里选中的节点都对，再让 App 新开一个连接，到“连接”里看它命中的规则和线路。
---

# 日常使用

不管用哪台设备，日常就盯三件事：用的哪份配置、哪种模式、哪条线路。下面说清楚
每样管什么，具体点哪里，看你设备的指南。

## 按设备查看完整操作

<nav class="guide-platform-grid" aria-label="按设备查看完整使用指南">
  <a href="/zh/guide/ios"><strong>iOS</strong><span>iPhone 与 iPad 完整指南</span></a>
  <a href="/zh/guide/macos"><strong>macOS</strong><span>Mac 完整指南</span></a>
  <a href="/zh/guide/tvos"><strong>tvOS</strong><span>Apple TV 完整指南</span></a>
</nav>

## 四样东西，各管一摊 {#先看懂四层关系}

<nav class="everyday-task-grid" aria-label="Clash 日常使用中的四样东西">
  <a href="#profile-决定可用内容"><strong>配置</strong><span>换一份，整套都换</span></a>
  <a href="#模式决定如何选路"><strong>出站模式</strong><span>规则、全局、直连</span></a>
  <a href="#策略组与节点决定具体线路"><strong>策略组与节点</strong><span>这类流量走哪条线</span></a>
  <a href="#connections-显示真实结果"><strong>连接</strong><span>每条连接实际去了哪</span></a>
</nav>

### 配置：换一份，整套都换 {#profile-决定可用内容}

一份配置里有节点、策略组、规则、DNS 和你自己的设置。切换配置，换的是这一整套，
不只是一个节点。

### 出站模式：走不走代理 {#模式决定如何选路}

| 模式 | 你得到 |
|---|---|
| 规则 | 按你的配置来：该走代理的走代理，该直连的直连，该拒绝的拒绝 |
| 全局 | 流量都走 `GLOBAL` 策略组里选中的那条线路 |
| 直连 | 不走代理 |

日常用“规则”就行。规则模式下，不同的 App、网站可能走不同的线路，所以没有一个
能代表全部流量的“当前节点”。直连模式下节点页是空的，这很正常。

选了直连，流量也还可能经过 Clash，只是不走代理。想让某个 App 单独走代理，看
[能否只代理某个应用](/zh/guide/config/inbound#per-app-proxy)。

### 策略组和节点：这类流量走哪条线 {#策略组与节点决定具体线路}

规则把不同的连接分给不同的策略组，你在策略组里点哪个节点，这类流量就走哪个。
自动选择的策略组会自己挑，不用你管。

测速能看出在现在这个网络下谁响应快。不过延迟低，不等于什么时候、在哪儿网速都快。

### 连接：每条连接实际去了哪 {#connections-显示真实结果}

“连接”里能看到每条连接要去哪、命中了哪条规则、走的哪条线路、用了多少流量。
规则模式下，想知道某个 App 到底走没走代理，看这里比查出口 IP 靠谱。

## 改完设置，确认用上了 {#确认新设置已经生效}

点过按钮不算数。按顺序看一遍：

1. **配置**：首页显示的是你要的那份配置。
2. **模式**：“出站模式”选在你要的那一项。
3. **节点**：对应策略组里选中的是你要的节点（Apple TV 上显示“使用中”）。
4. **新开一个连接**：只刷新网页，可能还在走老路线。
5. **看“连接”**：看这条新连接命中的规则和线路。

iPhone、iPad 和 Mac 首页的“出口 IP”卡片，只能说明这一次查询从哪出去；规则模式下，
别的流量可能走别的路。1.0.19 起，规则模式下点开这张卡片，能看到每条线路各自的出口。
Apple TV 目前没有这张卡片。

## 更改设置后，已有连接怎么办？

**已经开着的连接不会自己换路线。** 它们会接着走原来的路，等断开或重新连接后，
才用上新设置。各种操作的效果：

| 你做了什么 | 已有连接 | 什么时候用上新设置 |
|---|---|---|
| iPhone、iPad、Mac 上切换配置 | 通常会断开 | App 重新连上就用新配置 |
| Apple TV 上切换配置 | 先断开再重连，全部连接都会断 | 重连后就用新配置 |
| iPhone、iPad、Mac 上切换规则、全局、直连 | “切换节点或出站模式时断开连接”开着（默认）就会断开；关掉的话，继续走老路线 | App 重新连上就用新模式 |
| iPhone、iPad、Mac 上手动换节点 | 上面那个设置开着时，只断开经过这个策略组的连接 | App 重新连上就用新节点 |
| Apple TV 上切换模式或节点 | 不断开，继续走老路线 | 等它们断开或重新连接 |
| 停止后再启动 | 全部断开 | 重新连上的都用当前设置 |

VPN 一直显示已连接，下载、视频、游戏、通话也可能已经在背后断开重连过；反过来，
界面换成了新模式，开了很久的连接也可能还在走老路线。

### 想马上用上新设置？ {#需要立即使用新设置}

- iPhone、iPad、Mac：在“连接”里关掉旧连接，或者点“全部关闭”，再让 App 重新联网。
- Apple TV：关不了单条连接，先“停止”再“启动”就行。
- 正在下载、通话、打游戏或看视频时，别切配置，也别停止再启动，不然可能会断。

具体点哪里，回到 [iPhone 与 iPad](/zh/guide/ios)、[Mac](/zh/guide/macos) 或
[Apple TV](/zh/guide/tvos) 指南。
