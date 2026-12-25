---
layout: doc
title: Clash Core：Appleデバイスのためのプロキシコア
description: Clash Coreは、Clashを動かす完全オープンソースのプロキシコアです。mihomoをベースにAppleデバイス向けに調整。SDKのリリース、ビルド情報、Apple実機での測定結果を公開しています。
keywords:
  - Clash Core
  - mihomo Apple コア
  - NetworkExtension プロキシ コア
  - オープンソース ネットワークコア
  - Clash Core xcframework
jsonLd:
  "@context": https://schema.org
  "@graph":
    - "@type": WebPage
      "@id": https://clash.md/ja/core#webpage
      url: https://clash.md/ja/core
      name: Clash Core：Appleデバイスのためのプロキシコア
      description: Clash Coreは、Clashを動かす完全オープンソースのプロキシコアです。mihomoをベースにAppleデバイス向けに調整。SDKのリリース、ビルド情報、Apple実機での測定結果を公開しています。
      inLanguage: ja-JP
      isPartOf:
        "@id": https://clash.md/#website
      mainEntity:
        "@id": https://clash.md/ja/#core
      publisher:
        "@id": https://clash.md/#organization
      primaryImageOfPage:
        "@type": ImageObject
        contentUrl: https://clash.md/brand/clash-app-icon.svg
    - "@type": SoftwareSourceCode
      "@id": https://clash.md/ja/#core
      name: Clash Core
      description: AppleデバイスのClashを動かす、mihomoベースの完全オープンソースのプロキシコア。AppleのNetworkExtension向けに調整し、バージョン付きのSDKとして公開しています。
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
    <p class="product-eyebrow">Clash Core · mihomoベース</p>
    <h1><span>速さは、測れる。</span><span>コードは、読める。</span></h1>
    <p class="core-hero-lede">Clash Coreは、Clashアプリの中で実際の仕事をこなすコアです。すべての接続、すべてのDNSの名前解決、すべてのルールを処理します。実績あるmihomoをベースにAppleデバイス向けに調整し、高速でメモリも控えめ。通信の処理は、お使いのデバイスの中で。速度は実機で測った数字。ソースコードはすべて公開しているので、誰でも確かめられます。</p>
    <div class="product-actions">
      <a class="product-action product-action--primary" href="https://github.com/ProjectClash/Clash/releases/tag/v1.19.35-clash.2" target="_blank" rel="noopener noreferrer">最新のSDKをダウンロード</a>
      <a class="product-action product-action--secondary" href="https://github.com/ProjectClash/Clash" target="_blank" rel="noopener noreferrer">ソースコードを見る</a>
    </div>
  </div>
  <div class="core-release-panel" aria-label="Clash Coreの最新SDKと、そのアップストリームのコア">
    <img class="core-logo" src="/brand/clash-app-icon.svg" alt="Clash Coreのロゴ" width="256" height="256">
    <p>最新SDK</p>
    <strong><a href="https://github.com/ProjectClash/Clash/releases/tag/v1.19.35-clash.2" target="_blank" rel="noopener noreferrer">v1.19.35-clash.2</a></strong>
    <div class="core-public-release"><span>アップストリームのコア</span><a href="https://github.com/MetaCubeX/mihomo/releases/tag/v1.19.35" target="_blank" rel="noopener noreferrer">mihomo 1.19.35 ↗</a></div>
    <div class="core-platform-chips"><span>iOS</span><span>iPadOS</span><span>macOS</span><span>tvOS</span></div>
  </div>
</section>

<section class="core-section core-benchmarks" aria-labelledby="core-benchmarks-title">
  <div class="core-bench-light" aria-hidden="true"><span class="core-bench-curtain"></span><span class="core-bench-beam"></span></div>
  <div class="core-section-heading core-section-heading--light core-bench-heading">
    <p class="section-kicker">Mac、iPhone、iPad、Apple TVで実測</p>
    <p class="core-bench-figure" aria-hidden="true"><span>10</span><small>Gbit/s</small></p>
    <h2 id="core-benchmarks-title">Mac、iPhone、iPadで、<br>1接続の下りが10Gbit/s超え。</h2>
  </div>
  <ol class="core-bench-bars" aria-label="デバイス別の1接続あたりのダウンロード・アップロード速度">
    <li style="--v: 14.16"><span class="core-bench-device">Mac mini（M4 Pro）</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>14.16</strong> Gbit/s</span><small>上り 11.58 Gbit/s</small></span></li>
    <li style="--v: 12.29"><span class="core-bench-device">iPhone 17 Pro Max</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>12.29</strong> Gbit/s</span><small>上り 9.55 Gbit/s</small></span></li>
    <li style="--v: 11.00"><span class="core-bench-device">iPad Pro（M2）</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>11.00</strong> Gbit/s</span><small>上り 8.62 Gbit/s</small></span></li>
    <li style="--v: 8.32"><span class="core-bench-device">Apple TV 4K</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>8.32</strong> Gbit/s</span><small>上り 6.62 Gbit/s</small></span></li>
  </ol>
  <p class="core-benchmark-note">これはコアそのものが出せる速さで、お使いの回線の速度ではありません。テストはすべてデバイス内で完結し、外部のネットワークには一切出ません。実際の速度は、ネットワークとノードによって変わります。iPadでは、テスト中のメモリ使用量は14MiB未満です。</p>
</section>

<section class="core-section core-story" aria-labelledby="core-story-title">
  <div class="core-section-heading">
    <p class="section-kicker">Clashの心臓部</p>
    <h2 id="core-story-title">通信はすべて、ここを通る。<br>だから、確かめられて当然。</h2>
    <p>クライアントは、使いやすく。実際の仕事は、コアが引き受けます。接続も、DNSも、ルールも。何をして、何をしないのか、私たちの言葉を信じる必要はありません。コードは完全オープンソース。誰でも確かめられます。</p>
  </div>
  <div class="core-principle-grid">
    <article>
      <span>01</span>
      <h3>プライベートAPIは使わない</h3>
      <p>コアは、システムがVPNアプリ用に用意した拡張機能の中で動きます。プライベートAPIは一切使いません。</p>
    </article>
    <article>
      <span>02</span>
      <h3>操作はデバイスの中だけ</h3>
      <p>状態、通信量、接続、ログはデフォルトでこのデバイスに留まり、見られるのはアプリだけ。同じネットワークのほかのデバイスから接続できるのは、<strong>外部コントローラ</strong>を<strong>ローカルネットワーク</strong>に設定したときだけです。その場合も通信は暗号化され、シークレットが必要です。</p>
    </article>
    <article>
      <span>03</span>
      <h3>ダウンロードは頼まれたものだけ</h3>
      <p>プロファイルのダウンロードと保存は、クライアントの担当。コアがダウンロードするのは、ルールセットやgeoデータなど、構成に書かれたものだけです。それ以外は何も取得しません。</p>
    </article>
  </div>
</section>

<section class="core-section core-trust" aria-labelledby="core-trust-title">
  <div class="core-section-heading">
    <p class="section-kicker">オープンソース · 誰でも検証可能</p>
    <h2 id="core-trust-title">速さは、測れる。<br>安全も、確かめられるべきだ。</h2>
    <p>Clash Coreはmihomoの安定版に追従し、GPL-3.0のもとでオープンソースとして公開しています。ソースコード、ビルド情報、SDKのリリースは、すべてProjectClash/Clashで公開中。最新のv1.19.35-clash.2は、mihomo 1.19.35がベースです。コアのバージョン番号はApp Storeのクライアントとは別なので、一致しなくても問題ありません。</p>
  </div>
  <div class="core-release-facts">
    <article><span>最新SDK</span><strong>v1.19.35-clash.2</strong><p>ソースコード一式とビルド成果物はGitHubに</p></article>
    <article><span>アップストリームのコア</span><strong>mihomo 1.19.35</strong><p>mihomoの安定版に追従</p></article>
    <article><span>Appleプラットフォーム</span><strong>5つの環境</strong><p>iOSの実機とシミュレータ、macOS、tvOSの実機とシミュレータ</p></article>
  </div>
</section>

<section class="core-section core-capabilities" aria-labelledby="core-capabilities-title">
  <div class="core-section-heading">
    <p class="section-kicker">中身は実績十分</p>
    <h2 id="core-capabilities-title">使い慣れたClashの機能を、<br>Appleデバイスで。</h2>
  </div>
  <div class="core-capability-grid">
    <article><span>プロトコル</span><h3>いつものプロトコルで使える</h3><p>Shadowsocks、VMess、VLESS、Trojan、Snell、Hysteria2、TUIC、WireGuard、AnyTLS、NaiveProxy、SSHなど。よく使われるものは、どれも接続できます。</p></article>
    <article><span>DNS</span><h3>DNSもルールどおりに</h3><p>DoH、DoT、DoQでDNSを暗号化。ドメインごとに別のDNSサーバを使うことも、fake-IPを使うこともできます。</p></article>
    <article><span>ルーティング</span><h3>直接でいい通信は、直接</h3><p>ドメイン、IP、地域、ルールセットで振り分け。複数の条件を1つのルールにまとめることもできます。</p></article>
    <article><span>プロキシグループ</span><h3>いちばん速いノードへ、落ちたら次へ</h3><p>レイテンシがいちばん低いノードを自動で選び、使えなくなったら切り替えます。手動でも選べます。複数のノードに通信を分散したり、ノードの一覧をリモートから更新し続けたりもできます。</p></article>
    <article><span>手元で操作</span><h3>いまの動きが、そのまま見える</h3><p>状態、通信量、接続、ログの確認も、ノード選びも、レイテンシのテストも、接続を閉じるのも、アプリでタップするだけ。Macなら、ターミナルから<a href="/ja/guide/clash-cli">clash-cli</a>で操作することもできます。</p></article>
    <article><span>プラットフォームによる違い</span><h3>Macならアプリごとに振り分け</h3><p>Macのルールでは、アプリごと（プロセス名、実行ファイルのパス、UID）に振り分けられます。iPhone、iPad、Apple TVではシステムの制限により、アプリを条件にしたルールは使えません。</p></article>
  </div>
</section>

<section class="core-cta" aria-labelledby="core-cta-title">
  <p class="section-kicker">言葉より、コードで</p>
  <h2 id="core-cta-title">コードが見たい？どうぞ。</h2>
  <p>コードも、SDKのリリースも、セキュリティ情報も、すべてGitHubで公開しています。どこでも好きなだけ確かめてください。許可はいりません。</p>
  <div class="core-cta-links">
    <a href="https://github.com/ProjectClash/Clash" target="_blank" rel="noopener noreferrer">ソースコードを見る ↗</a>
    <a href="https://github.com/ProjectClash/Clash/releases" target="_blank" rel="noopener noreferrer">SDKのリリースを見る ↗</a>
    <a href="https://github.com/ProjectClash/Clash/security" target="_blank" rel="noopener noreferrer">リポジトリのセキュリティ ↗</a>
  </div>
</section>
