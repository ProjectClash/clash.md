---
layout: doc
title: 'Clash: the official app for iPhone, iPad, Mac, and Apple TV'
titleTemplate: 'Clash: the official app for iPhone, iPad, Mac, and Apple TV'
description: "The official Clash app on the App Store: a native, rule-based proxy for iPhone, iPad, Mac, and Apple TV. Fully open source, completely free."
keywords:
  - official Clash app
  - Clash App Store
  - Clash for Apple platforms
  - Clash iOS
  - Clash macOS
  - Clash tvOS
  - open-source proxy core
  - mihomo Apple client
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
      alternateName: Clash for iPhone, iPad, Mac, and Apple TV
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
      description: "The official Clash app on the App Store: a native, rule-based proxy for iPhone, iPad, Mac, and Apple TV. Fully open source, completely free."
      applicationCategory: UtilitiesApplication
      operatingSystem:
        - iOS
        - iPadOS
        - macOS
        - tvOS
      url: https://clash.md/
      downloadUrl: https://apps.apple.com/app/id6794257189
      softwareHelp: https://clash.md/guide/
      image: https://clash.md/og-clash-en.png
      screenshot:
        - https://clash.md/screenshots/hero/apple-product-lockup-official-light.webp
        - https://clash.md/screenshots/hero/apple-product-lockup-official-dark.webp
      codeRepository:
        - https://github.com/ProjectClash/Clash-Client
        - https://github.com/ProjectClash/Clash
      publisher:
        "@id": https://clash.md/#organization
      inLanguage: en-US
sidebar: false
aside: false
outline: false
pageClass: clash-home
---

<section class="product-hero">
  <div class="product-hero-copy">
    <p class="product-eyebrow">Rule-based proxy utility · powered by Clash Core</p>
    <h1><span class="product-hero-title-sub"><span class="product-hero-title-sub-part">A classic,</span> <span class="product-hero-title-sub-part">built natively for Apple.</span></span><span class="product-hero-title-main"><span class="product-hero-title-brand">Clash</span><span class="product-hero-title-rest">, <span class="product-hero-title-sub-part">the official app.</span></span></span></h1>
    <p class="product-lede"><span class="product-lede-hook">Same profiles. Same rules.</span><span class="product-lede-proof">Fully open source. Completely free.</span></p>
    <div class="product-actions">
      <AppStoreBadge />
      <ClashFilm mode="link" />
    </div>
    <p class="product-platform-line">iPhone <span>·</span> iPad <span>·</span> Mac <span>·</span> Apple TV</p>
  </div>
  <div class="product-hero-visual" role="img" aria-label="Clash running on Apple TV, Mac, iPad, and iPhone">
    <img class="product-device-lockup product-device-lockup--light" src="/screenshots/hero/apple-product-lockup-official-light.webp" alt="" width="3460" height="1300" fetchpriority="high" aria-hidden="true">
    <img class="product-device-lockup product-device-lockup--dark" src="/screenshots/hero/apple-product-lockup-official-dark.webp" alt="" width="3460" height="1300" fetchpriority="high" aria-hidden="true">
  </div>
</section>

<section class="open-source-proof" aria-labelledby="open-source-proof-title">
  <div class="open-source-proof-copy">
    <p class="section-kicker">A commitment to open source</p>
    <h2 id="open-source-proof-title"><span>A privacy tool</span><span>should never ask for blind trust.</span></h2>
    <p>Your profiles, your DNS lookups, and every connection pass through it, so it should never be a black box. The client and the core are both fully open source. Don't take our word for what they do or don't do. Read the code.</p>
  </div>
  <div class="open-source-proof-links">
    <a href="https://github.com/ProjectClash/Clash-Client" target="_blank" rel="noopener noreferrer"><span>Native client</span><strong>ProjectClash/Clash-Client ↗</strong></a>
    <a href="/core"><span>The core behind Clash</span><strong>Meet Clash Core →</strong></a>
    <a href="/guide/privacy-model"><span>Privacy model</span><strong>See what we never collect →</strong></a>
  </div>
</section>

<section class="platform-stage" aria-labelledby="platform-stage-title">
  <div class="platform-stage-heading">
    <p class="section-kicker">Same profiles · Same rules</p>
    <h2 id="platform-stage-title">Switch screens, not habits.</h2>
    <p>iPhone, iPad, Mac, and Apple TV all run the same core and read the same profiles. Only the controls change, and every one is a native app.</p>
  </div>
  <div class="platform-stage-grid">
    <article class="platform-preview platform-preview--mobile">
      <div class="platform-preview-copy">
        <span>iPhone + iPad</span>
        <h3>Mobile devices</h3>
        <p>Connect from Control Center, Shortcuts, or Siri, and let Clash connect or disconnect on its own as you move between Wi-Fi and cellular.</p>
        <a class="platform-preview-link" href="/platforms/ios">Explore iPhone + iPad →</a>
      </div>
      <div class="platform-preview-media platform-preview-media--mobile">
        <img class="platform-ipad" src="/screenshots/platforms/ios/ipad-home.webp" alt="Clash home on iPad" loading="lazy">
        <img class="platform-iphone" src="/screenshots/platforms/ios/iphone-home.webp" alt="Clash home on iPhone" loading="lazy">
      </div>
    </article>
    <article class="platform-preview platform-preview--mac">
      <div class="platform-preview-copy">
        <span>Mac</span>
        <h3>Desktop</h3>
        <p>Connect, switch modes, and pick nodes from the menu bar without leaving what you're doing. Browsers and download tools can each take their own route.</p>
        <a class="platform-preview-link" href="/platforms/macos">Explore Mac →</a>
      </div>
      <div class="platform-preview-media">
        <img src="/screenshots/platforms/macos/home-en.webp" alt="Clash native window on Mac" loading="lazy">
      </div>
    </article>
    <article class="platform-preview platform-preview--tv">
      <div class="platform-preview-copy">
        <span>Apple TV</span>
        <h3>Living room</h3>
        <p>Runs right on Apple TV, no router changes needed. Change routes with the Siri Remote without getting off the couch.</p>
        <a class="platform-preview-link" href="/platforms/tvos">Explore Apple TV →</a>
      </div>
      <div class="platform-preview-media">
        <img src="/screenshots/platforms/tvos/home.webp" alt="Clash designed for Apple TV and the Siri Remote" loading="lazy">
      </div>
    </article>
  </div>
</section>

<ClashGuideInvite />
