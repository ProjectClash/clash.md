---
layout: doc
title: Clash 官方正版 · iPhone、iPad、Mac 与 Apple TV 原生 App
titleTemplate: Clash 官方正版 · iPhone、iPad、Mac 与 Apple TV 原生 App
description: App Store 上的 Clash 官方正版，用 Apple 原生打造的规则分流工具，支持 iPhone、iPad、Mac 与 Apple TV。还是原来的配置，还是熟悉的规则，全开源、全免费。
keywords:
  - Clash 官方正版
  - Clash App Store
  - Clash Apple全平台
  - Clash iOS
  - Clash macOS
  - Clash tvOS
  - 开源代理内核
  - mihomo Apple客户端
jsonLd:
  "@context": https://schema.org
  "@graph":
    - "@type": Organization
      "@id": https://clash.md/#organization
      name: ProjectClash
      url: https://clash.md/
      logo: https://clash.md/brand/clash-app-icon.png
      sameAs:
        - https://github.com/ProjectClash
        - https://t.me/clashbyclash
        - https://x.com/ClashbyClash
    - "@type": WebSite
      "@id": https://clash.md/#website
      url: https://clash.md/
      name: Clash
      alternateName: Clash 官方正版
      publisher:
        "@id": https://clash.md/#organization
      about:
        "@id": https://clash.md/#app
      inLanguage:
        - en-US
        - zh-CN
        - ja-JP
        - ru-RU
    - "@type": SoftwareApplication
      "@id": https://clash.md/#app
      name: Clash
      description: App Store 上的 Clash 官方正版，用 Apple 原生打造的规则分流工具，支持 iPhone、iPad、Mac 与 Apple TV。还是原来的配置，还是熟悉的规则，全开源、全免费。
      applicationCategory: UtilitiesApplication
      operatingSystem:
        - iOS
        - iPadOS
        - macOS
        - tvOS
      url: https://clash.md/
      downloadUrl: https://apps.apple.com/app/id6794257189
      softwareHelp: https://clash.md/zh/guide/
      image: https://clash.md/og-clash-zh.png
      screenshot:
        - https://clash.md/screenshots/hero/apple-product-lockup-official-light-zh.webp
        - https://clash.md/screenshots/hero/apple-product-lockup-official-dark-zh.webp
      codeRepository:
        - https://github.com/ProjectClash/Clash-Client
        - https://github.com/ProjectClash/Clash
      publisher:
        "@id": https://clash.md/#organization
      inLanguage: zh-CN
sidebar: false
aside: false
outline: false
pageClass: clash-home
---

<section class="product-hero">
  <div class="product-hero-copy">
    <p class="product-eyebrow">基于规则的网络代理工具 · 由 Clash Core 驱动</p>
    <h1><span class="product-hero-title-sub"><span class="product-hero-title-sub-part">用 Apple 原生打造经典</span></span><span class="product-hero-title-main"><span class="product-hero-title-brand">Clash</span><span class="product-hero-title-rest">，官方正版</span></span></h1>
    <p class="product-lede"><span class="product-lede-hook">还是原来的配置，还是熟悉的规则。</span><span class="product-lede-proof">全开源、全免费。</span></p>
    <div class="product-actions">
      <AppStoreBadge locale="zh" />
      <ClashFilm mode="link" />
    </div>
    <p class="product-platform-line">iPhone <span>·</span> iPad <span>·</span> Mac <span>·</span> Apple TV</p>
  </div>
  <div class="product-hero-visual" role="img" aria-label="运行在 Apple TV、Mac、iPad 与 iPhone 上的 Clash 中文界面">
    <img class="product-device-lockup product-device-lockup--light" src="/screenshots/hero/apple-product-lockup-official-light-zh.webp" alt="" width="3460" height="1300" fetchpriority="high" aria-hidden="true">
    <img class="product-device-lockup product-device-lockup--dark" src="/screenshots/hero/apple-product-lockup-official-dark-zh.webp" alt="" width="3460" height="1300" fetchpriority="high" aria-hidden="true">
  </div>
</section>

<section class="open-source-proof" aria-labelledby="open-source-proof-title">
  <div class="open-source-proof-copy">
    <p class="section-kicker">向开源致敬</p>
    <h2 id="open-source-proof-title"><span>保护隐私的工具，</span><span>不该要求你盲目信任。</span></h2>
    <p>你的配置、DNS 和每一条连接都要从它这儿过，它最不该是个黑盒。客户端和内核的代码全部公开：我们做了什么、没做什么，不用听我们说，翻代码就知道。</p>
  </div>
  <div class="open-source-proof-links">
    <a href="https://github.com/ProjectClash/Clash-Client" target="_blank" rel="noopener noreferrer"><span>原生客户端</span><strong>ProjectClash/Clash-Client ↗</strong></a>
    <a href="/zh/core"><span>驱动 Clash 的内核</span><strong>了解 Clash Core →</strong></a>
    <a href="/zh/guide/privacy-model"><span>隐私模型</span><strong>看看我们不收集什么 →</strong></a>
  </div>
</section>

<section class="platform-stage" aria-labelledby="platform-stage-title">
  <div class="platform-stage-heading">
    <p class="section-kicker">配置不变 · 规则不变</p>
    <h2 id="platform-stage-title">换了屏幕，不用换习惯。</h2>
    <p>iPhone、iPad、Mac 和 Apple TV 跑的是同一个内核，认的是同一套配置。换台设备，变的只是操作方式，每台上都是原生 App。</p>
  </div>
  <div class="platform-stage-grid">
    <article class="platform-preview platform-preview--mobile">
      <div class="platform-preview-copy">
        <span>iPhone + iPad</span>
        <h3>移动设备</h3>
        <p>控制中心、快捷指令或 Siri，一下就连上；在 Wi-Fi 和蜂窝网络之间切换，也能按你的设定自动连接或断开。</p>
        <a class="platform-preview-link" href="/zh/platforms/ios">了解 iPhone + iPad →</a>
      </div>
      <div class="platform-preview-media platform-preview-media--mobile">
        <img class="platform-ipad" src="/screenshots/platforms/ios/ipad-home-zh.webp" alt="iPad 上的 Clash 首页" loading="lazy">
        <img class="platform-iphone" src="/screenshots/platforms/ios/iphone-home-zh.webp" alt="iPhone 上的 Clash 首页" loading="lazy">
      </div>
    </article>
    <article class="platform-preview platform-preview--mac">
      <div class="platform-preview-copy">
        <span>Mac</span>
        <h3>桌面系统</h3>
        <p>连接、切模式、选节点，菜单栏点一下就行，不用打断手头的活；浏览器、下载工具还能各走各的线路。</p>
        <a class="platform-preview-link" href="/zh/platforms/macos">了解 Mac →</a>
      </div>
      <div class="platform-preview-media">
        <img src="/screenshots/platforms/macos/home-zh.webp" alt="Mac 上的 Clash 原生窗口" loading="lazy">
      </div>
    </article>
    <article class="platform-preview platform-preview--tv">
      <div class="platform-preview-copy">
        <span>Apple TV</span>
        <h3>客厅电视</h3>
        <p>直接装在 Apple TV 上，不用改路由器；窝在沙发上，拿 Siri Remote 就能换线路。</p>
        <a class="platform-preview-link" href="/zh/platforms/tvos">了解 Apple TV →</a>
      </div>
      <div class="platform-preview-media">
        <img src="/screenshots/platforms/tvos/home.webp" alt="为 Apple TV 与 Siri Remote 设计的 Clash" loading="lazy">
      </div>
    </article>
  </div>
</section>

<ClashGuideInvite />
