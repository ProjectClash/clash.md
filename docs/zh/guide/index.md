---
title: 开始使用
description: 在 iPhone、iPad、Mac 或 Apple TV 上添加自己的 Clash 或 mihomo 配置，选择线路并完成第一次连接。
keywords:
  - Clash使用教程
  - Clash iPhone添加配置
  - mihomo YAML导入
  - Clash节点测速
  - Clash规则模式
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: 如何在 Apple 平台上开始使用 Clash
  description: 加上自己的 Clash 或 mihomo 配置，选一条线路，点“启动”就连上了。
  inLanguage: zh-CN
  supply:
    - "@type": HowToSupply
      name: 你自己的 Clash 或 mihomo 配置，或者配置链接
  step:
    - "@type": HowToStep
      position: 1
      name: 添加配置
      text: 在 iPhone、iPad 或 Mac 上粘贴配置链接或配置内容、扫二维码或导入文件；Apple TV 上输入配置链接。
      url: https://clash.md/zh/guide/#_1-添加配置
    - "@type": HowToStep
      position: 2
      name: 选择线路
      text: 进入“代理”（Apple TV 上是“节点”），在策略组里点一条线路。
      url: https://clash.md/zh/guide/#_2-选择线路
    - "@type": HowToStep
      position: 3
      name: 连接
      text: 回首页点“启动”。第一次连接时，系统会问能不能添加 VPN 配置，点允许。Mac 第一次可能显示“设置”或“激活”，先点它，再按系统提示允许。
      url: https://clash.md/zh/guide/#_3-连接
---

# 开始使用

Clash 不送节点。带上你自己的 Clash 或 mihomo 配置，三步就能连上。

::: tip 配置别乱晒
配置链接、配置文件和备份被别人拿到，可能就能用你的节点。网上求助时，别贴真实链接、
用户名、密码和密钥，日志也先打码再发。
:::

## 三步连接

### 1. 添加配置

- iPhone：还没有配置时，首页就能直接加；以后点底栏的“配置”，再点右上角的 ＋。
- iPad、Mac：点侧边栏的“配置”，再点右上角的 ＋。

粘贴配置链接、扫二维码，或者导入文件，哪种顺手用哪种。
Apple TV 上输入 http 或 https 开头的配置链接就行。

::: details iPhone 底栏没有“配置”？
那是 1.0.21 或更早的版本：点首页左上角的配置名，进去就能添加。
:::

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-1a-zh.webp" alt="未连接的 iPhone 首页，底栏中间的“配置”" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-1b-zh.webp" alt="“配置”页，点开右上角的 ＋，有四种加法" width="681" height="940" loading="lazy">
  <span>点底栏的“配置”</span>
  <span>点右上角的 ＋，粘贴链接、扫码或导入文件</span>
</figure>

### 2. 选择线路

进入“代理”（Apple TV 上是“节点”），在策略组里点一条线路。延迟越低，响应越快。
自动选择的策略组会自己挑，不用你操心。

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-2a-zh.webp" alt="未连接的 iPhone 首页，“代理”卡片" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-2b-zh.webp" alt="“代理”页的策略组，点一条线路" width="681" height="940" loading="lazy">
  <span>点首页的“代理”</span>
  <span>在策略组里点一条线路</span>
</figure>

### 3. 连接

回首页点“启动”。第一次连接时，系统会问能不能添加 VPN 配置，点允许。Mac 第一次可能显示“设置”或“激活”，先点它，再按系统提示允许。

日常用“规则”模式就好：哪些走代理、哪些直连，全按你的配置来。

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-3a-zh.webp" alt="未连接的首页，右上角是“启动”按钮" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-3b-zh.webp" alt="已连接的首页，按钮变成“停止”，下面显示连接时长" width="681" height="940" loading="lazy">
  <span>点右上角的“启动”</span>
  <span>连上后显示“停止”和连接时长</span>
</figure>

::: tip 还要另外开 TUN 模式吗？
不用，连上就行。配置里写了 `tun.enable: false` 也照样连着；想停，在 Clash 里断开就好。
[详细说明](/zh/guide/config/inbound#tun-mode)
:::

::: info 想自己写一份配置？
从[配置最佳实践与最小模板](/zh/guide/config/best-practice)抄起就行。要查某一项怎么写，
看[完整配置参考](/zh/guide/config/)。
:::

## 已经连接，接下来呢？

<section class="guide-next-card" aria-labelledby="everyday-use-title-zh">
  <div class="guide-next-card-heading">
    <div>
      <span>日常使用</span>
      <h3 id="everyday-use-title-zh">从会连接，到真正用顺手。</h3>
    </div>
    <ClashMascot pose="guide" />
  </div>
  <p>换配置、换节点、换模式，看清每条连接走了哪条路，改完设置让它马上用上。</p>
  <a href="/zh/guide/everyday-use">查看日常使用 →</a>
</section>

## 按设备继续

<nav class="guide-platform-grid" aria-label="按设备查看使用方法">
  <a href="/zh/guide/ios"><strong>iOS</strong><span>iPhone 与 iPad 完整指南</span></a>
  <a href="/zh/guide/macos"><strong>macOS</strong><span>Mac 完整指南</span></a>
  <a href="/zh/guide/tvos"><strong>tvOS</strong><span>Apple TV 完整指南</span></a>
</nav>

## 继续了解

<nav class="config-topic-grid" aria-label="继续了解 Clash">
  <a href="/zh/guide/everyday-use"><strong>日常使用</strong><span>换配置、换节点、看连接</span></a>
  <a href="/zh/guide/config/best-practice"><strong>配置最佳实践</strong><span>从一份最小模板写起</span></a>
  <a href="/zh/guide/config/"><strong>配置参考</strong><span>每一项设置怎么写</span></a>
  <a href="/zh/guide/compatibility"><strong>兼容性说明</strong><span>把已有的配置和节点带过来</span></a>
  <a href="/zh/guide/protocols"><strong>支持的协议</strong><span>你的节点协议支不支持</span></a>
  <a href="/zh/guide/privacy-model"><strong>隐私模型</strong><span>哪些数据只留在你的设备上</span></a>
</nav>
