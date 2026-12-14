---
title: はじめに
description: iPhone、iPad、Mac、Apple TVで自分のClashまたはmihomoの構成を追加し、サーバを選んで最初の接続までを済ませます。
keywords:
  - Clash 使い方
  - Clash iPhone プロファイル追加
  - mihomo YAML 読み込み
  - Clash ノード レイテンシテスト
  - Clash ルールモード
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: Appleの各デバイスでClashを使い始めるには
  description: 自分のClashまたはmihomoの構成を追加し、経路を選んで「接続」をタップします。
  inLanguage: ja-JP
  supply:
    - "@type": HowToSupply
      name: 自分のClashまたはmihomoの構成、またはプロファイルURL
  step:
    - "@type": HowToStep
      position: 1
      name: プロファイルを追加する
      text: iPhone、iPad、MacではプロファイルURLか構成テキストを貼り付ける、QRコードを読み取る、ファイルを読み込むのいずれかを行います。Apple TVではプロファイルURLを入力します。
      url: https://clash.md/ja/guide/#add-profile
    - "@type": HowToStep
      position: 2
      name: 経路を選ぶ
      text: 「プロキシ」（Apple TVでは「ノード」）を開き、プロキシグループの中で経路をタップします。
      url: https://clash.md/ja/guide/#choose-a-route
    - "@type": HowToStep
      position: 3
      name: 接続する
      text: ホームに戻って「接続」をタップします。初回はVPN構成の追加を求められるので許可します。Macでは初回に「設定」や「有効化」と表示されることがあるので、それを押してシステムの指示に従います。
      url: https://clash.md/ja/guide/#connect
---

# はじめに

Clashにサーバは付いてきません。自分のClashまたはmihomoの構成を用意すれば、
接続までは3ステップです。

::: tip プロファイルは人に見せない
プロファイルURL、構成ファイル、バックアップを手に入れた人は、そのサーバを使えるように
なるかもしれません。ネットで助けを求めるときは、実際のURL、ユーザー名、パスワード、
鍵を貼らず、ログも先に伏せ字にしてください。
:::

## 3ステップで接続

### 1. プロファイルを追加する {#add-profile}

- iPhone：ホーム左上のプロファイル名をタップして**プロファイルセンター**を開きます。
- iPadとMac：サイドバーの**プロファイル**を開きます。

次に**プロファイルを追加**で、プロファイルURLか構成テキストを貼り付ける、QRコードを
読み取る、ファイルを読み込むのいずれかを行います。やりやすい方法で構いません。
Apple TVでは、httpまたはhttpsで始まるプロファイルURLを入力します。

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-1a-en.webp" alt="接続前のiPhoneのホーム。左上にプロファイル名がある" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-1b-en.webp" alt="プロファイルセンターのプロファイルを追加カード" width="681" height="940" loading="lazy">
  <span>ホームでプロファイル名をタップ</span>
  <span>プロファイルを追加から、リンクの貼り付け・読み取り・読み込み</span>
</figure>

### 2. 経路を選ぶ {#choose-a-route}

**プロキシ**（Apple TVでは**ノード**）を開き、プロキシグループの中で経路をタップします。
レイテンシが低いほど応答が速くなります。自動で選ぶグループはそのままにしておいて
構いません。

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-2a-en.webp" alt="接続前のiPhoneのホームにあるプロキシカード" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-2b-en.webp" alt="プロキシグループの中で使用中の経路" width="681" height="940" loading="lazy">
  <span>ホームでプロキシをタップ</span>
  <span>プロキシグループの中で経路をタップ</span>
</figure>

### 3. 接続する {#connect}

ホームに戻り**接続**をタップします。初回はVPN構成の追加を求められるので、許可します。
Macでは初回にボタンが**設定**または**有効化**と表示されることがあります。その場合は
ボタンを押し、システムの指示に従ってください。

日常使いでは**ルール**モードのままで構いません。プロキシを通る通信と直接接続する通信は、
すべて構成が決めます。

<figure class="guide-steps">
  <img src="/screenshots/guide/connect-3a-en.webp" alt="接続前のホーム。右上に接続ボタンがある" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/connect-3b-en.webp" alt="接続後のホーム。ボタンが切断に変わり、下に接続時間が出ている" width="681" height="940" loading="lazy">
  <span>右上の接続をタップ</span>
  <span>接続すると切断に変わり、接続時間が出ます</span>
</figure>

::: tip TUNモードも別にオンにする必要はありますか？
いいえ。接続するだけで十分です。構成に`tun.enable: false`とあっても接続は保たれ、
止めたいときはClashで切断します。
[詳しく見る](/ja/guide/config/inbound#tun-mode)
:::

::: info 構成を自分で書きたい場合
[構成のベストプラクティスと最小テンプレート](/ja/guide/config/best-practice)から始めてください。
個々の設定を調べたいときは[構成リファレンスの全体](/ja/guide/config/)を見てください。
:::

## 接続できたら次に

<section class="guide-next-card" aria-labelledby="everyday-use-title-ja">
  <div class="guide-next-card-heading">
    <div>
      <span>日常の使い方</span>
      <h3 id="everyday-use-title-ja">接続した状態から、自分で操れる状態へ。</h3>
    </div>
    <ClashMascot pose="guide" />
  </div>
  <p>プロファイル、ノード、モードを切り替え、それぞれの接続が実際にどこを通っているかを確かめ、新しい設定をすぐ反映させられます。</p>
  <a href="/ja/guide/everyday-use">日常の使い方を見る →</a>
</section>

## デバイスごとに続ける

<nav class="guide-platform-grid" aria-label="デバイス別の使い方を見る">
  <a href="/ja/guide/ios"><strong>iOS</strong><span>iPhoneとiPadの詳しいガイド</span></a>
  <a href="/ja/guide/macos"><strong>macOS</strong><span>Macの詳しいガイド</span></a>
  <a href="/ja/guide/tvos"><strong>tvOS</strong><span>Apple TVの詳しいガイド</span></a>
</nav>

## さらに知る

<nav class="config-topic-grid" aria-label="Clashのほかのガイド">
  <a href="/ja/guide/everyday-use"><strong>日常の使い方</strong><span>プロファイルとノードの切り替え、接続の確認</span></a>
  <a href="/ja/guide/config/best-practice"><strong>構成のベストプラクティス</strong><span>最小テンプレートから始める</span></a>
  <a href="/ja/guide/config/"><strong>構成リファレンス</strong><span>各設定の書き方</span></a>
  <a href="/ja/guide/compatibility"><strong>互換性</strong><span>手持ちの構成とノードを持ち込む</span></a>
  <a href="/ja/guide/protocols"><strong>対応プロトコル</strong><span>使うノードのプロトコルに対応しているか</span></a>
  <a href="/ja/guide/privacy-model"><strong>プライバシーモデル</strong><span>デバイスの中にとどまるもの</span></a>
</nav>
