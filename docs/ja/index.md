---
layout: doc
title: 'Clash：iPhone、iPad、Mac、Apple TVの公式アプリ'
titleTemplate: 'Clash：iPhone、iPad、Mac、Apple TVの公式アプリ'
description: "App Storeの公式Clash。Appleネイティブのルールベースプロキシで、iPhone、iPad、Mac、Apple TVに対応。完全にオープンソース、完全に無料。"
keywords:
  - Clash 公式アプリ
  - Clash App Store
  - Clash Apple 全プラットフォーム
  - Clash iOS
  - Clash macOS
  - Clash tvOS
  - オープンソース プロキシコア
  - mihomo Apple クライアント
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
      alternateName: iPhone、iPad、Mac、Apple TVのClash
      publisher:
        "@id": https://clash.md/#organization
      about:
        "@id": https://clash.md/#app
      inLanguage:
        - en-US
        - zh-CN
        - ja-JP
    - "@type": SoftwareApplication
      "@id": https://clash.md/#app
      name: Clash
      description: "App Storeの公式Clash。Appleネイティブのルールベースプロキシで、iPhone、iPad、Mac、Apple TVに対応。完全にオープンソース、完全に無料。"
      applicationCategory: UtilitiesApplication
      operatingSystem:
        - iOS
        - iPadOS
        - macOS
        - tvOS
      url: https://clash.md/
      downloadUrl: https://apps.apple.com/app/id6794257189
      softwareHelp: https://clash.md/ja/guide/
      image: https://clash.md/og-clash-en.png
      screenshot:
        - https://clash.md/screenshots/hero/apple-product-lockup-official-light.webp
        - https://clash.md/screenshots/hero/apple-product-lockup-official-dark.webp
      codeRepository:
        - https://github.com/ProjectClash/Clash-Client
        - https://github.com/ProjectClash/Clash
      publisher:
        "@id": https://clash.md/#organization
      inLanguage: ja-JP
sidebar: false
aside: false
outline: false
pageClass: clash-home
---

<section class="product-hero">
  <div class="product-hero-copy">
    <p class="product-eyebrow">ルールベースのプロキシ · Clash Core搭載</p>
    <h1><span class="product-hero-title-sub"><span class="product-hero-title-sub-part">定番を、</span> <span class="product-hero-title-sub-part">Appleのためにネイティブに。</span></span><span class="product-hero-title-main"><span class="product-hero-title-brand">Clash</span><span class="product-hero-title-rest">、<span class="product-hero-title-sub-part">公式アプリ。</span></span></span></h1>
    <p class="product-lede"><span class="product-lede-hook">いつものプロファイル。いつものルール。</span><span class="product-lede-proof">完全にオープンソース。完全に無料。</span></p>
    <div class="product-actions">
      <AppStoreBadge locale="ja" />
    </div>
    <p class="product-platform-line">iPhone <span>·</span> iPad <span>·</span> Mac <span>·</span> Apple TV</p>
  </div>
  <div class="product-hero-visual" role="img" aria-label="Apple TV、Mac、iPad、iPhoneで動くClash">
    <img class="product-device-lockup product-device-lockup--light" src="/screenshots/hero/apple-product-lockup-official-light.webp" alt="" width="3460" height="1300" fetchpriority="high" aria-hidden="true">
    <img class="product-device-lockup product-device-lockup--dark" src="/screenshots/hero/apple-product-lockup-official-dark.webp" alt="" width="3460" height="1300" fetchpriority="high" aria-hidden="true">
  </div>
</section>

<section class="open-source-proof" aria-labelledby="open-source-proof-title">
  <div class="open-source-proof-copy">
    <p class="section-kicker">オープンソースへの約束</p>
    <h2 id="open-source-proof-title"><span>プライバシーの道具は、</span><span>何も見せずに信じさせてはいけない。</span></h2>
    <p>プロファイル、DNSの照会、すべての接続がここを通るのだから、中身の見えない箱であってはいけません。クライアントもコアも完全にオープンソースです。何をするのか、しないのかを、私たちの言葉でなくコードで確かめてください。</p>
  </div>
  <div class="open-source-proof-links">
    <a href="https://github.com/ProjectClash/Clash-Client" target="_blank" rel="noopener noreferrer"><span>ネイティブのクライアント</span><strong>ProjectClash/Clash-Client ↗</strong></a>
    <a href="/ja/core"><span>Clashを支えるコア</span><strong>Clash Coreを見る →</strong></a>
    <a href="/ja/guide/privacy-model"><span>プライバシーモデル</span><strong>集めないものを見る →</strong></a>
  </div>
</section>

<section class="platform-stage" aria-labelledby="platform-stage-title">
  <div class="platform-stage-heading">
    <p class="section-kicker">同じプロファイル · 同じルール</p>
    <h2 id="platform-stage-title">画面は変わっても、習慣はそのまま。</h2>
    <p>iPhone、iPad、Mac、Apple TVはどれも同じコアで動き、同じプロファイルを読みます。変わるのは操作方法だけで、どれもネイティブのアプリです。</p>
  </div>
  <div class="platform-stage-grid">
    <article class="platform-preview platform-preview--mobile">
      <div class="platform-preview-copy">
        <span>iPhone + iPad</span>
        <h3>モバイル</h3>
        <p>コントロールセンター、ショートカット、Siriから接続でき、Wi-Fiとモバイル回線を行き来するとClashが自分で接続・切断します。</p>
        <a class="platform-preview-link" href="/ja/platforms/ios">iPhone + iPadを見る →</a>
      </div>
      <div class="platform-preview-media platform-preview-media--mobile">
        <img class="platform-ipad" src="/screenshots/platforms/ios/ipad-home.webp" alt="iPadのClashのホーム" loading="lazy">
        <img class="platform-iphone" src="/screenshots/platforms/ios/iphone-home.webp" alt="iPhoneのClashのホーム" loading="lazy">
      </div>
    </article>
    <article class="platform-preview platform-preview--mac">
      <div class="platform-preview-copy">
        <span>Mac</span>
        <h3>デスクトップ</h3>
        <p>作業を離れずに、メニューバーから接続、モードの切り替え、ノードの選択ができます。ブラウザとダウンロードツールはそれぞれ別の経路を使えます。</p>
        <a class="platform-preview-link" href="/ja/platforms/macos">Macを見る →</a>
      </div>
      <div class="platform-preview-media">
        <img src="/screenshots/platforms/macos/home-en.webp" alt="MacのClashのネイティブウィンドウ" loading="lazy">
      </div>
    </article>
    <article class="platform-preview platform-preview--tv">
      <div class="platform-preview-copy">
        <span>Apple TV</span>
        <h3>リビング</h3>
        <p>Apple TVでそのまま動き、ルーターを変える必要はありません。ソファを立たずに、Siri Remoteで経路を変えられます。</p>
        <a class="platform-preview-link" href="/ja/platforms/tvos">Apple TVを見る →</a>
      </div>
      <div class="platform-preview-media">
        <img src="/screenshots/platforms/tvos/home.webp" alt="Apple TVとSiri Remoteのために作られたClash" loading="lazy">
      </div>
    </article>
  </div>
</section>

<ClashGuideInvite />
