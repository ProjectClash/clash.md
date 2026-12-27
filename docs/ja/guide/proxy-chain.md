---
title: プロキシチェーンの設定
description: プロキシ事業者のノードを経由して、住宅IPから出る設定です。Clashで3ステップでプロキシチェーンを作り、ホームの外部IPで動作を確認します。
keywords:
  - Clash プロキシチェーン
  - 前段プロキシ
  - dialer-proxy
  - 住宅IP
  - 多段プロキシ
---

# プロキシチェーンの設定 {#set-up-a-proxy-chain}

プロキシチェーンは、あるノードの通信を、先に別のノードに通すしくみです。よくあるのは、住宅IPへ直接つなぐと遅い、または不安定なので、プロキシ事業者のノードを経由させる使い方です。Webサイトから見えるのは住宅IPのままで、接続はプロキシ事業者のノードのおかげで速く安定します。

```text
このデバイス → 入口ノード（プロキシ事業者） → 出口ノード（住宅IP） → Webサイト
```

::: info 必要なもの
Clash 1.0.19以降（iPhone、iPad、Mac）。Apple TVではプロキシチェーンを作れません。
:::

## 先に出口ノードを追加する {#add-your-exit-node-first}

使用中のプロファイルを「オリジナル」で動かしている場合（読み込んだ構成ファイルは、たいていこちらです）は、この手順ではなく、[プロファイルを「オリジナル」で動かしている場合](#if-your-profile-runs-as-original)に進んでください。

プロキシ事業者のサブスクリプションがすでにClashに入っていれば、入口ノードはそろっています。出口ノード（住宅IP）は自分で追加します。

1. **プロキシ**を開き、右上の＋をタップします。
2. `socks5://`や`vless://`のようなリンクがあれば、貼り付けます。アドレス、ポート、ユーザー名、パスワードしかなければ、**新しいノード**をタップして入力します。Macでは＋をクリックし、**共有リンクから追加…**または**新しいノード…**を選びます。

## 3つのステップ {#three-steps}

### 1. プロキシチェーンを作る {#_1-create-a-proxy-chain}

**プロキシ**を開き、右上の＋をタップして、**新しいプロキシチェーン**を選びます。Macでは、**プロキシ**の右上の＋をクリックして、**新しいプロキシチェーン…**を選びます。

<figure class="guide-steps">
  <img src="/screenshots/guide/chain-1a-en.webp" alt="「プロキシ」ページ。右上に＋がある" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/chain-1b-en.webp" alt="「ノードを追加」にある「新しいプロキシチェーン」" width="681" height="940" loading="lazy">
  <span>「プロキシ」で＋をタップ</span>
  <span>「新しいプロキシチェーン」を選ぶ</span>
</figure>

### 2. 入口と出口を選ぶ {#_2-pick-both-ends}

**入口ノード**でプロキシ事業者のノードを、**出口ノード**で住宅IPを選び、**完了**（Macでは**追加**）をタップします。名前は空欄でかまいません。Clashが「入口 → 出口」の形で名前を付けます。

別のソースのノードも追加するか聞かれたら、**追加**をタップします。

::: tip 出口ノードで住宅IPを選べないときは
選べるのは、ノードライブラリにあるノードだけです。前段プロキシを設定済みのノードは選べません。

- すでに前段プロキシを設定したノードは、それ自体がチェーンになっています。プロキシグループでそのまま選んでください。
- 「オリジナル」で動かしているプロファイルの中に追加したノードなら、代わりに[プロファイルを「オリジナル」で動かしている場合](#if-your-profile-runs-as-original)の手順を使います。
:::

<figure class="guide-steps">
  <img src="/screenshots/guide/chain-2a-en.webp" alt="「新しいプロキシチェーン」で入口ノードを選び終え、出口ノードを選んでいるところ" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/chain-2b-en.webp" alt="両方のノードを選んだ状態。右上に「完了」がある" width="681" height="940" loading="lazy">
  <span>入口はプロキシ事業者のノード、出口は住宅IP</span>
  <span>両方選んだら「完了」をタップ</span>
</figure>

### 3. チェーンを使う {#_3-use-the-chain}

**プロキシ**に戻り、ほかのノードと同じように、プロキシグループでチェーンをタップします。接続したら、ホームの**外部IP**を確認します。住宅IPが表示されていれば完了です。

<figure class="guide-steps">
  <img src="/screenshots/guide/chain-3a-en.webp" alt="プロキシグループでプロキシチェーンを選んだところ" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/chain-3b-en.webp" alt="接続中のホーム。「外部IP」に住宅IPが表示されている" width="681" height="940" loading="lazy">
  <span>プロキシグループでチェーンをタップ</span>
  <span>「外部IP」が住宅IPに変わる</span>
</figure>

プロキシ事業者のサブスクリプションが更新されても、入口ノードの名前が同じなら、チェーンはそのまま使えます。名前が変わったり、ノードがなくなったりすると、Clashが知らせるので、選び直してください。

## ノードの選び方 {#choosing-the-nodes}

- 入口ノードには、プロキシ事業者のノードから速くて安定したものを選びます。チェーンのレイテンシは2区間の合計なので、住宅IPに近い入口ノードのほうが、たいてい速くなります。
- 出口ノードには、SOCKS5、HTTP、Shadowsocks、Trojanが最も安定します。Hysteria2、TUIC、WireGuardなどUDPベースのプロトコルや、RealityやShadowTLSで偽装したノードは、出口ノードにするとつながらないことがよくあります。これはmihomoのドキュメントにある助言です。

## 「トンネル」では作れない理由 {#why-not-tunnels}

**トンネル**は、このデバイスのポートを特定のアドレスに転送する機能で、プロキシをつなげるものではありません。mihomoの`relay`グループも、すでに非推奨です。チェーンには、代わりに前段プロキシ（`dialer-proxy`）を使います。古いプロファイルに`relay`グループが残っていると、Clashが**プロキシチェーン**で整理するように案内します。

## プロファイルを「オリジナル」で動かしている場合 {#if-your-profile-runs-as-original}

プロファイルを**オリジナル**で動かしているときは、出口ノードに前段プロキシを直接設定します。

出口ノードをまだ追加していなければ、**プロキシ**を開いて＋をタップし、**新しいノード**を選んで入力します。Macでは＋をクリックして**新しいノード…**を選び、開いたページで**新しいノード**をクリックします。

1. 下部の**プロファイル**をタップし、プロファイルの横の ⓘ をタップします。
2. **プロキシ**をタップし、続けてノードをタップします。
3. **ルーティング**の**前段プロキシ**をタップし、ノードかグループを選んで、**保存**をタップします。

iPadでは、サイドバーの**プロファイル**を開きます。Macでは、サイドバーの**プロファイル**をクリックし、プロファイル名をクリックしてから、**プロキシ**を開きます。サブスクリプションURLから追加したプロファイルは、変更すると、サブスクリプションに合わせて更新されなくなります。

## YAMLで書く {#in-yaml}

出口ノードに`dialer-proxy`を書き、入口のノードかグループの名前を指定します。

```yaml
proxies:
  - name: Residential IP
    type: socks5
    server: residential.example.com
    port: 1080
    username: YOUR_USER
    password: YOUR_PASSWORD
    dialer-proxy: Provider node
```

詳しくは[dialer-proxyでチェーンを作る](/ja/guide/config/outbound/dialer-proxy)をご覧ください。
