---
layout: doc
title: AppleデバイスのためのClash Core
description: Clash CoreはClashを支える完全オープンソースのプロキシコアです。mihomoを基にAppleデバイス向けに調整され、SDKのリリース、ビルドの詳細、実機での計測結果を公開しています。
keywords:
  - Clash Core
  - mihomo Apple コア
  - NetworkExtension プロキシコア
  - オープンソース ネットワークコア
  - Clash Core xcframework
jsonLd:
  "@context": https://schema.org
  "@graph":
    - "@type": WebPage
      "@id": https://clash.md/ja/core#webpage
      url: https://clash.md/ja/core
      name: AppleデバイスのためのClash Core
      description: Clash CoreはClashを支える完全オープンソースのプロキシコアです。mihomoを基にAppleデバイス向けに調整され、SDKのリリース、ビルドの詳細、実機での計測結果を公開しています。
      inLanguage: ja-JP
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
      description: Clashを支える、完全オープンソースでmihomoを基にしたAppleデバイス向けのプロキシコア。Apple NetworkExtension向けに調整され、バージョン付きのSDKとして公開されています。
      url: https://clash.md/ja/core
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
      inLanguage: ja-JP
sidebar: false
aside: false
outline: false
pageClass: core-product-page
---

<section class="core-hero">
  <div class="core-hero-copy">
    <p class="product-eyebrow">Clash Core · mihomoを基に</p>
    <h1><span>測れる速さ。</span><span>読めるコード。</span></h1>
    <p class="core-hero-lede">Clash Coreは、Clashアプリの中で実際の仕事をするコアです。すべての接続、すべてのDNSの照会、すべてのルールを扱います。実績のあるmihomoを基にAppleデバイス向けに調整され、速く、メモリにもやさしく動きます。通信は自分のデバイスで処理され、速度の数値は実機から取り、ソースコードは誰でも確かめられるよう公開しています。</p>
    <div class="product-actions">
      <a class="product-action product-action--primary" href="https://github.com/ProjectClash/Clash/releases/tag/v1.19.34-clash.3" target="_blank" rel="noopener noreferrer">最新のSDKをダウンロード</a>
      <a class="product-action product-action--secondary" href="https://github.com/ProjectClash/Clash" target="_blank" rel="noopener noreferrer">ソースコードを見る</a>
    </div>
  </div>
  <div class="core-release-panel" aria-label="最新のClash Core SDKとその上流のコア">
    <img class="core-logo" src="/brand/clash-app-icon.svg" alt="Clash Coreのロゴ" width="256" height="256">
    <p>最新のSDK</p>
    <strong><a href="https://github.com/ProjectClash/Clash/releases/tag/v1.19.34-clash.3" target="_blank" rel="noopener noreferrer">v1.19.34-clash.3</a></strong>
    <div class="core-public-release"><span>上流のコア</span><a href="https://github.com/MetaCubeX/mihomo/releases/tag/v1.19.34" target="_blank" rel="noopener noreferrer">mihomo 1.19.34 ↗</a></div>
    <div class="core-platform-chips"><span>iOS</span><span>iPadOS</span><span>macOS</span><span>tvOS</span></div>
  </div>
</section>

<section class="core-section core-benchmarks" aria-labelledby="core-benchmarks-title">
  <div class="core-bench-light" aria-hidden="true"><span class="core-bench-curtain"></span><span class="core-bench-beam"></span></div>
  <div class="core-section-heading core-section-heading--light core-bench-heading">
    <p class="section-kicker">Mac、iPhone、iPad、Apple TVで計測</p>
    <p class="core-bench-figure" aria-hidden="true"><span>10</span><small>Gbit/s</small></p>
    <h2 id="core-benchmarks-title">Mac、iPhone、iPadは<br>1本の接続で10 Gbit/sを超えてダウンロードします。</h2>
  </div>
  <ol class="core-bench-bars" aria-label="デバイスごとの単一接続のダウンロードとアップロードの速度">
    <li style="--v: 14.16"><span class="core-bench-device">Mac mini（M4 Pro）</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>14.16</strong> Gbit/s</span><small>アップロード 11.58 Gbit/s</small></span></li>
    <li style="--v: 12.29"><span class="core-bench-device">iPhone 17 Pro Max</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>12.29</strong> Gbit/s</span><small>アップロード 9.55 Gbit/s</small></span></li>
    <li style="--v: 11.00"><span class="core-bench-device">iPad Pro（M2）</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>11.00</strong> Gbit/s</span><small>アップロード 8.62 Gbit/s</small></span></li>
    <li style="--v: 8.32"><span class="core-bench-device">Apple TV 4K</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>8.32</strong> Gbit/s</span><small>アップロード 6.62 Gbit/s</small></span></li>
  </ol>
  <p class="core-benchmark-note">これはコア自体が出せる速さで、インターネットの速度ではありません。試験はすべてデバイス上で完結し、外部のネットワークには触れません。実際の速度はネットワークとノードによります。iPadでは、試験中のメモリは14 MiB未満のままです。</p>
</section>

<section class="core-section core-story" aria-labelledby="core-story-title">
  <div class="core-section-heading">
    <p class="section-kicker">Clashの心臓部</p>
    <h2 id="core-story-title">すべての通信がここを通る。<br>だから、確かめられるべきです。</h2>
    <p>クライアントは物事を簡単に保ちます。実際の仕事、つまり接続、DNS、ルールを担うのはコアです。何をして何をしないかを、私たちの言葉でなくコードで確かめてください。完全にオープンソースなので、誰でも確認できます。</p>
  </div>
  <div class="core-principle-grid">
    <article>
      <span>01</span>
      <h3>非公開のAPIは使いません</h3>
      <p>コアは、VPNアプリのためにシステムが用意した拡張の中で動きます。非公開のAPIは一切使いません。</p>
    </article>
    <article>
      <span>02</span>
      <h3>制御はデバイスの中に</h3>
      <p>既定では、状態、通信量、接続、ログはこのデバイスの中にとどまり、アプリだけが見られます。ネットワーク上のほかのデバイスが入れるのは、<strong>外部コントローラ</strong>を<strong>ローカルネットワーク</strong>にした場合だけで、その場合も接続は暗号化され、シークレットキーが必要です。</p>
    </article>
    <article>
      <span>03</span>
      <h3>頼まれたものだけをダウンロード</h3>
      <p>プロファイルのダウンロードと保存はクライアントが行います。コアがダウンロードするのは、構成が求めたものだけです。ルールセットや地理データなどで、それ以外はありません。</p>
    </article>
  </div>
</section>

<section class="core-section core-trust" aria-labelledby="core-trust-title">
  <div class="core-section-heading">
    <p class="section-kicker">オープンソース · 第三者が検証できる</p>
    <h2 id="core-trust-title">速さは測れます。<br>安全性も、確かめられるべきです。</h2>
    <p>Clash Coreはmihomoの安定版のリリースに追随し、GPL-3.0でオープンソースとして公開されています。ソースコード、ビルドの詳細、SDKのリリースはすべてProjectClash/Clashで公開しています。最新のv1.19.34-clash.3はmihomo 1.19.34を基にしています。コアのバージョン番号はクライアントのApp Storeのバージョンとは別なので、一致はしません。</p>
  </div>
  <div class="core-release-facts">
    <article><span>最新のSDK</span><strong>v1.19.34-clash.3</strong><p>ソースとビルド成果物の全体がGitHubにあります</p></article>
    <article><span>上流のコア</span><strong>mihomo 1.19.34</strong><p>mihomoの安定版のリリースに追随します</p></article>
    <article><span>Appleのプラットフォーム</span><strong>5つの環境</strong><p>iOSの実機とシミュレータ、macOS、tvOSの実機とシミュレータ</p></article>
  </div>
</section>

<section class="core-section core-capabilities" aria-labelledby="core-capabilities-title">
  <div class="core-section-heading">
    <p class="section-kicker">中身は実績あり</p>
    <h2 id="core-capabilities-title">知っているClashの機能が、<br>Appleのデバイスに。</h2>
  </div>
  <div class="core-capability-grid">
    <article><span>プロトコル</span><h3>使い慣れたプロトコルで動く</h3><p>Shadowsocks、VMess、VLESS、Trojan、Snell、Hysteria2、TUIC、WireGuard、AnyTLS、SSHなど。よく使われるものはどれも接続できます。</p></article>
    <article><span>DNS</span><h3>DNSもルールに従う</h3><p>DoH、DoT、DoQによる暗号化DNS、ドメインごとに別のDNSサーバ、Fake-IPも使えます。</p></article>
    <article><span>振り分け</span><h3>直接接続すべきものは直接接続</h3><p>ドメイン、IP、地域、ルールセットで振り分け、複数の条件を1つのルールにまとめられます。</p></article>
    <article><span>プロキシグループ</span><h3>最速のノード、自動の切り替え</h3><p>レイテンシが最も低いノードを自動で使い、落ちたときは切り替えます。手動で選ぶこともできます。複数のノードに通信を分散したり、ノードの一覧をリモートから更新し続けたりもできます。</p></article>
    <article><span>ローカルの操作</span><h3>いま起きていることを、そのまま見る</h3><p>状態、通信量、接続、ログの確認、ノードの選択、レイテンシテスト、接続を閉じる操作まで、アプリのタップでできます。Macでは<a href="/ja/guide/clash-cli">clash-cli</a>でターミナルから操作することもできます。</p></article>
    <article><span>プラットフォームの違い</span><h3>Macではアプリごとに振り分け</h3><p>Macでは、ルールでアプリ（プロセス名、実行ファイルのパス、UID）ごとに振り分けられます。iPhone、iPad、Apple TVではシステムが許さないため、そちらのルールでアプリを識別することはできません。</p></article>
  </div>
</section>

<section class="core-cta" aria-labelledby="core-cta-title">
  <p class="section-kicker">言葉を信じる必要はありません</p>
  <h2 id="core-cta-title">コードが欲しいなら、読んでください。</h2>
  <p>コード、SDKのリリース、セキュリティの情報はすべてGitHubで公開しています。好きなだけ確かめてください。許可は要りません。</p>
  <div class="core-cta-links">
    <a href="https://github.com/ProjectClash/Clash" target="_blank" rel="noopener noreferrer">ソースコードを見る ↗</a>
    <a href="https://github.com/ProjectClash/Clash/releases" target="_blank" rel="noopener noreferrer">SDKのリリースを見る ↗</a>
    <a href="https://github.com/ProjectClash/Clash/security" target="_blank" rel="noopener noreferrer">リポジトリのセキュリティ ↗</a>
  </div>
</section>
