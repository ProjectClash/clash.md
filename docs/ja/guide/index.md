---
title: はじめに
description: iPhone、iPad、Mac、Apple TVに自分のClashまたはmihomoの構成を追加し、サーバを選んで、最初の接続をするまで。
keywords:
  - Clash 使い方
  - Clash iPhone プロファイル 追加
  - mihomo YAML 読み込み
  - Clash ノード レイテンシ テスト
  - Clash ルールモード
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: AppleプラットフォームでClashを使い始める方法
  description: 自分のClashまたはmihomoの構成を追加し、経路を選び、「開始」をタップして接続します。
  inLanguage: ja-JP
  supply:
    - "@type": HowToSupply
      name: 自分のClashまたはmihomoの構成、またはプロファイルURL
  step:
    - "@type": HowToStep
      position: 1
      name: プロファイルを追加
      text: iPhone、iPad、Macでは、プロファイルURLや構成のテキストを貼り付けるか、QRコードをスキャンするか、ファイルを読み込みます。Apple TVでは、プロファイルURLを入力します。
      url: https://clash.md/ja/guide/#_1-add-a-profile
    - "@type": HowToStep
      position: 2
      name: 経路を選択
      text: 「プロキシ」（Apple TVでは「ノード」）を開き、プロキシグループの中の経路をタップします。
      url: https://clash.md/ja/guide/#_2-choose-a-route
    - "@type": HowToStep
      position: 3
      name: 接続
      text: ホームに戻り、「開始」をタップします。初回は、VPN構成の追加を求められるので、許可してください。Macでは、初回のボタンが「設定」または「有効にする」になっていることがあります。クリックして、システムの案内に従ってください。
      url: https://clash.md/ja/guide/#_3-connect
---

# はじめに {#getting-started}

Clashにサーバは付属しません。自分のClashまたはmihomoの構成を用意すれば、3ステップで接続できます。

::: tip プロファイルは人に見せない
プロファイルURL、構成ファイル、バックアップが他人の手に渡ると、サーバを使われてしまうおそれがあります。ネットで質問するときは、実際のURL、ユーザー名、パスワード、鍵を絶対に載せないでください。ログも、伏せるべき部分を消してから載せましょう。
:::

## 3ステップで接続 {#connect-in-three-steps}

### 1. プロファイルを追加 {#_1-add-a-profile}

- iPhone：プロファイルがまだないときは、ホームからそのまま追加できます。それ以降は、下の**プロファイル**をタップし、右上の＋をタップします。
- iPadとMac：サイドバーの**プロファイル**を開き、右上の＋を選びます。

プロファイルURLを貼り付ける、QRコードをスキャンする、ファイルを読み込む。いちばん楽な方法でどうぞ。Apple TVでは、httpまたはhttpsで始まるプロファイルURLを入力するだけです。

::: details iPhoneに「プロファイル」タブがない？
バージョン1.0.21以前をお使いです。ホーム左上のプロファイル名をタップし、そこから追加してください。
:::

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-1a-en.webp" alt="接続前のiPhoneのホーム。タブバーの中央に「プロファイル」がある" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-1b-en.webp" alt="「プロファイル」ページで右上の＋を開き、4つの追加方法が表示されている" width="681" height="940" loading="lazy">
  <span>下の「プロファイル」をタップ</span>
  <span>＋をタップし、リンクの貼り付け、スキャン、ファイルの読み込みから選ぶ</span>
</figure>

### 2. 経路を選択 {#_2-choose-a-route}

**プロキシ**（Apple TVでは**ノード**）を開き、プロキシグループの中の経路をタップします。レイテンシが低いほど、反応が速くなります。自動選択のグループはClashがノードを選ぶので、そのままでかまいません。

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-2a-en.webp" alt="接続前のiPhoneのホームにある「プロキシ」カード" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-2b-en.webp" alt="「プロキシ」のプロキシグループで、経路をタップするところ" width="681" height="940" loading="lazy">
  <span>ホームの「プロキシ」をタップ</span>
  <span>プロキシグループの中の経路をタップ</span>
</figure>

### 3. 接続 {#_3-connect}

ホームに戻り、**開始**をタップします。初回は、VPN構成の追加を求められるので、許可してください。Macでは、初回のボタンが**設定**または**有効にする**になっていることがあります。クリックして、システムの案内に従ってください。

ふだんは**ルール**モードのままで大丈夫です。何をプロキシに通し、何を直接つなぐかは、すべて構成で決まります。

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-3a-en.webp" alt="接続前のホーム。右上に「開始」ボタンがある" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-3b-en.webp" alt="接続後のホーム。ボタンは「停止」に変わり、下に接続時間が表示されている" width="681" height="940" loading="lazy">
  <span>右上の「開始」をタップ</span>
  <span>接続すると、「停止」と接続時間が表示される</span>
</figure>

::: tip TUNモードもオンにする必要はありますか？
いいえ。接続するだけで十分です。構成に`tun.enable: false`と書いてあっても、接続は続きます。止めたいときは、Clashで切断してください。[詳しく見る](/ja/guide/config/inbound#tun-mode)
:::

::: info 自分で構成を書きたいときは
[構成のベストプラクティスと最小テンプレート](/ja/guide/config/best-practice)から始めましょう。特定の設定を調べるときは、[構成リファレンス](/ja/guide/config/)をご覧ください。
:::

## 接続できたら、次は？ {#connected-what-next}

<section class="guide-next-card" aria-labelledby="everyday-use-title-en">
  <div class="guide-next-card-heading">
    <div>
      <span>日常の使い方</span>
      <h3 id="everyday-use-title-en">「つながる」から「使いこなす」へ。</h3>
    </div>
    <ClashMascot pose="guide" />
  </div>
  <p>プロファイル、ノード、モードを切り替える。接続が実際にどこを通っているかを見る。新しい設定をすぐに効かせる。そのやり方をまとめました。</p>
  <a href="/ja/guide/everyday-use">日常の使い方を見る →</a>
</section>

## デバイス別に見る {#continue-with-your-device}

<nav class="guide-platform-grid" aria-label="デバイス別の使い方">
  <a href="/ja/guide/ios"><strong>iOS</strong><span>iPhoneとiPadの完全ガイド</span></a>
  <a href="/ja/guide/macos"><strong>macOS</strong><span>Macの完全ガイド</span></a>
  <a href="/ja/guide/tvos"><strong>tvOS</strong><span>Apple TVの完全ガイド</span></a>
</nav>

## もっと知る {#keep-exploring}

<nav class="config-topic-grid" aria-label="そのほかのClashガイド">
  <a href="/ja/guide/everyday-use"><strong>日常の使い方</strong><span>プロファイルとノードの切り替え、接続の確認</span></a>
  <a href="/ja/guide/config/best-practice"><strong>構成のベストプラクティス</strong><span>最小テンプレートから始める</span></a>
  <a href="/ja/guide/config/"><strong>構成リファレンス</strong><span>すべての設定の書き方</span></a>
  <a href="/ja/guide/compatibility"><strong>互換性</strong><span>手持ちの構成とノードを使う</span></a>
  <a href="/ja/guide/protocols"><strong>対応プロトコル</strong><span>手持ちのノードのプロトコルは使える？</span></a>
  <a href="/ja/guide/privacy-model"><strong>プライバシーモデル</strong><span>デバイスの中に留まるもの</span></a>
</nav>
