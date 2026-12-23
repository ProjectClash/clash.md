---
layout: doc
title: Clash Core · 驱动 Clash 的开源代理内核
description: Clash Core 是驱动 Clash、面向 Apple NetworkExtension 调校的完整开源 mihomo 代理内核，提供 SDK 发行版、构建信息与真机实测。
keywords:
  - Clash Core
  - mihomo Apple内核
  - NetworkExtension代理内核
  - 开源网络内核
  - Clash Core xcframework
jsonLd:
  "@context": https://schema.org
  "@graph":
    - "@type": WebPage
      "@id": https://clash.md/zh/core#webpage
      url: https://clash.md/zh/core
      name: Clash Core · 驱动 Clash 的开源代理内核
      description: Clash Core 是驱动 Clash、面向 Apple NetworkExtension 调校的完整开源 mihomo 代理内核，提供 SDK 发行版、构建信息与真机实测。
      inLanguage: zh-CN
      isPartOf:
        "@id": https://clash.md/#website
      mainEntity:
        "@id": https://clash.md/#core
      publisher:
        "@id": https://clash.md/#organization
      primaryImageOfPage:
        "@type": ImageObject
        contentUrl: https://clash.md/brand/clash-app-icon.svg
    - "@type": SoftwareSourceCode
      "@id": https://clash.md/#core
      name: Clash Core
      description: 驱动 Clash、面向 Apple NetworkExtension 调校的完整开源 mihomo 代理内核，提供带版本的 SDK 发行版。
      url: https://clash.md/zh/core
      image: https://clash.md/brand/clash-app-icon.svg
      codeRepository: https://github.com/ProjectClash/Clash
      sameAs: https://github.com/ProjectClash/Clash
      license: https://www.gnu.org/licenses/gpl-3.0.html
      programmingLanguage: Go
      runtimePlatform:
        - iOS
        - iPadOS
        - macOS
        - tvOS
      isBasedOn: https://github.com/MetaCubeX/mihomo
      isPartOf:
        "@id": https://clash.md/#app
      publisher:
        "@id": https://clash.md/#organization
      inLanguage: zh-CN
sidebar: false
aside: false
outline: false
pageClass: core-product-page
---

<section class="core-hero">
  <div class="core-hero-copy">
    <p class="product-eyebrow">Clash Core · 基于 mihomo</p>
    <h1><span>快，是实测。</span><span>信任，是开源。</span></h1>
    <p class="core-hero-lede">Clash Core 是 Clash 客户端里真正干活的内核：每条连接、每次 DNS 查询、每条规则，都由它处理。它基于成熟的 mihomo，专门为 Apple 设备调校过，跑得快，内存占得少。流量就在你自己的设备上处理，速度是真机实测，完整源码公开，谁都能查。</p>
    <div class="product-actions">
      <a class="product-action product-action--primary" href="https://github.com/ProjectClash/Clash/releases/tag/v1.19.35-clash.2" target="_blank" rel="noopener noreferrer">下载最新 SDK</a>
      <a class="product-action product-action--secondary" href="https://github.com/ProjectClash/Clash" target="_blank" rel="noopener noreferrer">查看完整源码</a>
    </div>
  </div>
  <div class="core-release-panel" aria-label="最新 Clash Core SDK 及其上游内核">
    <img class="core-logo" src="/brand/clash-app-icon.svg" alt="Clash Core 标志" width="256" height="256">
    <p>最新 SDK</p>
    <strong><a href="https://github.com/ProjectClash/Clash/releases/tag/v1.19.35-clash.2" target="_blank" rel="noopener noreferrer">v1.19.35-clash.2</a></strong>
    <div class="core-public-release"><span>上游内核</span><a href="https://github.com/MetaCubeX/mihomo/releases/tag/v1.19.35" target="_blank" rel="noopener noreferrer">mihomo 1.19.35 ↗</a></div>
    <div class="core-platform-chips"><span>iOS</span><span>iPadOS</span><span>macOS</span><span>tvOS</span></div>
  </div>
</section>

<section class="core-section core-benchmarks" aria-labelledby="core-benchmarks-title">
  <div class="core-bench-light" aria-hidden="true"><span class="core-bench-curtain"></span><span class="core-bench-beam"></span></div>
  <div class="core-section-heading core-section-heading--light core-bench-heading">
    <p class="section-kicker">Mac、iPhone、iPad 与 Apple TV 真机实测</p>
    <p class="core-bench-figure" aria-hidden="true"><span>10</span><small>Gbit/s</small></p>
    <h2 id="core-benchmarks-title">Mac、iPhone 与 iPad<br>单连接下载都超过万兆。</h2>
  </div>
  <ol class="core-bench-bars" aria-label="各设备单连接下载与上传速度">
    <li style="--v: 14.16"><span class="core-bench-device">Mac mini（M4 Pro）</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>14.16</strong> Gbit/s</span><small>上传 11.58 Gbit/s</small></span></li>
    <li style="--v: 12.29"><span class="core-bench-device">iPhone 17 Pro Max</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>12.29</strong> Gbit/s</span><small>上传 9.55 Gbit/s</small></span></li>
    <li style="--v: 11.00"><span class="core-bench-device">iPad Pro（M2）</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>11.00</strong> Gbit/s</span><small>上传 8.62 Gbit/s</small></span></li>
    <li style="--v: 8.32"><span class="core-bench-device">Apple TV 4K</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>8.32</strong> Gbit/s</span><small>上传 6.62 Gbit/s</small></span></li>
  </ol>
  <p class="core-benchmark-note">这测的是内核自己能跑多快，不是你的网速：测试全程在这台设备上，没走外部网络。你实际能跑多快，看你的网络和节点。iPad 跑测速时，内存也不超过 14 MiB。</p>
</section>

<section class="core-section core-story" aria-labelledby="core-story-title">
  <div class="core-section-heading">
    <p class="section-kicker">Clash 的心脏</p>
    <h2 id="core-story-title">流量经过哪里，<br>信任就该落在哪里。</h2>
    <p>客户端负责好用，内核负责干活：你的连接、DNS 和规则都由它处理。它做什么、不做什么，不用听我们承诺，代码全部公开，谁都能查。</p>
  </div>
  <div class="core-principle-grid">
    <article>
      <span>01</span>
      <h3>不调用私有 API</h3>
      <p>内核跑在系统给 VPN 类 App 准备的扩展里，全程不调用私有 API。</p>
    </article>
    <article>
      <span>02</span>
      <h3>控制留在设备本地</h3>
      <p>状态、流量、连接和日志默认只留在这台设备上，只给 App 自己看。想让同一局域网里的设备也能连进来，得你自己在「外部控制器」里选「局域网」，而且连接加密，有密钥才进得来。</p>
    </article>
    <article>
      <span>03</span>
      <h3>只下你配置里写的</h3>
      <p>订阅由客户端下载和保存。内核只下载配置里写明的东西，比如规则集和 geo 数据，别的一概不下。</p>
    </article>
  </div>
</section>

<section class="core-section core-trust" aria-labelledby="core-trust-title">
  <div class="core-section-heading">
    <p class="section-kicker">完整开源 · 可独立审阅</p>
    <h2 id="core-trust-title">性能可以测，<br>安全也应该能查。</h2>
    <p>内核跟着 mihomo 稳定版走，以 GPL-3.0 许可开源。源码、构建信息和 SDK 都公开在 ProjectClash/Clash 仓库，最新的 v1.19.35-clash.2 基于 mihomo 1.19.35。内核版本号和 App Store 上客户端的版本号各算各的，对不上很正常。</p>
  </div>
  <div class="core-release-facts">
    <article><span>最新 SDK</span><strong>v1.19.35-clash.2</strong><p>完整源码与构建产物均在 GitHub</p></article>
    <article><span>上游内核</span><strong>mihomo 1.19.35</strong><p>跟随 mihomo 稳定版本</p></article>
    <article><span>Apple 平台</span><strong>5 种运行环境</strong><p>iOS 真机与模拟器、macOS、tvOS 真机与模拟器</p></article>
  </div>
</section>

<section class="core-section core-capabilities" aria-labelledby="core-capabilities-title">
  <div class="core-section-heading">
    <p class="section-kicker">久经考验</p>
    <h2 id="core-capabilities-title">你熟悉的 Clash 玩法，<br>在 Apple 设备上照样能用。</h2>
  </div>
  <div class="core-capability-grid">
    <article><span>协议</span><h3>常见线路都能接</h3><p>Shadowsocks、VMess、VLESS、Trojan、Snell、Hysteria2、TUIC、WireGuard、AnyTLS、NaiveProxy、SSH 等，常见的都能连。</p></article>
    <article><span>DNS</span><h3>解析也按规则走</h3><p>DNS 能加密（DoH、DoT、DoQ），不同域名还能交给不同的 DNS 服务器，fake-IP 也支持。</p></article>
    <article><span>路由</span><h3>该直连的直连</h3><p>按域名、IP、地区或规则集分流，还能把几个条件组合成一条规则。</p></article>
    <article><span>策略组</span><h3>自动挑快的，挂了自动换</h3><p>自动挑延迟最低的节点，挂了就换一个；也能手动选，或者让几个节点分摊流量。节点列表还能从远程自动更新。</p></article>
    <article><span>本机控制</span><h3>运行状态看得见</h3><p>看状态、流量、连接和日志，选节点、测延迟、断开连接，在客户端里点一下就行。Mac 上还能用 <a href="/zh/guide/clash-cli">clash-cli</a> 在终端里操控。</p></article>
    <article><span>平台差异</span><h3>Mac 上能按 App 分流</h3><p>在 Mac 上，规则可以按 App 分流（进程名、可执行路径或 UID）。iPhone、iPad 和 Apple TV 受系统限制，做不到按 App 分流。</p></article>
  </div>
</section>

<section class="core-cta" aria-labelledby="core-cta-title">
  <p class="section-kicker">不必只听我们说</p>
  <h2 id="core-cta-title">想看代码，直接看。</h2>
  <p>代码、SDK 发布和安全信息都公开在 GitHub 上，想查就查，不用跟谁打招呼。</p>
  <div class="core-cta-links">
    <a href="https://github.com/ProjectClash/Clash" target="_blank" rel="noopener noreferrer">查看完整源码 ↗</a>
    <a href="https://github.com/ProjectClash/Clash/releases" target="_blank" rel="noopener noreferrer">查看 SDK 发行版 ↗</a>
    <a href="https://github.com/ProjectClash/Clash/security" target="_blank" rel="noopener noreferrer">仓库安全信息 ↗</a>
  </div>
</section>
