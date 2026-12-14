---
title: プロキシチェーンを組む
description: プロバイダのノードを入口にして、自宅の回線のIPから通信を出します。Clashで3ステップの設定を行い、ホームの外部IPで動きを確かめます。
keywords:
  - Clash プロキシチェーン
  - dialer proxy
  - dialer-proxy
  - 自宅回線のIP
  - チェーン接続
---

# プロキシチェーンを組む

プロキシチェーンは、あるノードの通信を、先に別のノードへ通す仕組みです。
よくあるのは、自宅回線のIPだけでは遅い、または不安定な場合に、プロバイダのノードを
入口にして通す使い方です。サイトからは自宅回線のIPが見え、プロバイダのノードが接続の
速さと安定を保ちます。

```text
デバイス → 入口ノード（プロバイダ） → 出口ノード（自宅回線のIP） → サイト
```

::: info 必要なもの
iPhone、iPad、MacのClash 1.0.19以降。Apple TVではプロキシチェーンを作れません。
:::

## 先に出口ノードを追加する

プロバイダのサブスクリプションがClashに入っていれば、それが入口ノードになります。
出口ノード（自宅回線のIP）は自分で追加してください。

1. **プロキシ**を開き、右上の⊕をタップします。
2. `socks5://`や`vless://`のようなリンクがあれば貼り付けます。アドレス、ポート、
   ユーザー名、パスワードしか分からない場合は、**手動**をタップして入力します。

## 3つのステップ

### 1. プロキシチェーンを作る

**プロキシ**を開き、右上の⊕をタップして**プロキシチェーンを新規作成**を選びます。
Macでは**プロキシ**の右上の＋をクリックし、**プロキシチェーンを新規作成…**を選びます。

<figure class="guide-steps">
  <img src="/screenshots/guide/chain-1a-en.webp" alt="プロキシのページ。右上に⊕がある" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/chain-1b-en.webp" alt="ノードを追加にあるプロキシチェーンを新規作成" width="681" height="940" loading="lazy">
  <span>プロキシで⊕をタップ</span>
  <span>プロキシチェーンを新規作成を選ぶ</span>
</figure>

### 2. 両端を選ぶ

**入口ノード**ではプロバイダのノードを、**出口ノード**では自宅回線のIPを選びます。
**完了**をタップします。名前は空のままで構いません。Clashが「入口 → 出口」の形で
自動的に名付けます。

別のソースのノードも追加するかとClashが尋ねてきたら、**追加**をタップします。

::: tip 出口ノードで自宅回線のIPを選べない
選べるのはノードライブラリにあるノードだけで、すでにdialer proxyが設定されている
ノードは選べません。

- すでにdialer proxyを設定してあるなら、それはもうチェーンです。プロキシグループで
  それを選ぶだけで構いません。
- 元のまま動くプロファイルの中で追加したノードなら、
  [プロファイルが元のまま動く場合](#if-your-profile-runs-as-original)の手順を使ってください。
:::

<figure class="guide-steps">
  <img src="/screenshots/guide/chain-2a-en.webp" alt="入口ノードを選び、出口ノードを選んでいるところ" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/chain-2b-en.webp" alt="両方のノードを選び、右上に完了がある" width="681" height="940" loading="lazy">
  <span>入口：プロバイダのノード、出口：自宅回線のIP</span>
  <span>両方選んだら完了をタップ</span>
</figure>

### 3. チェーンを使う

**プロキシ**に戻り、ほかのノードと同じように、プロキシグループでチェーンをタップします。
接続したら、ホームの**外部IP**を確かめてください。自宅回線のIPが出ていれば完了です。

<figure class="guide-steps">
  <img src="/screenshots/guide/chain-3a-en.webp" alt="プロキシグループで選ばれたプロキシチェーン" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/chain-3b-en.webp" alt="接続中のホーム。外部IPに自宅回線のIPが出ている" width="681" height="940" loading="lazy">
  <span>プロキシグループでチェーンをタップ</span>
  <span>外部IPに自宅回線のIPが出ます</span>
</figure>

プロバイダのサブスクリプションが更新されても、チェーンは動き続けます。組み直す必要は
ありません。

## ノードの選び方

- 入口ノードには、プロバイダの速く安定したノードを選んでください。チェーンのレイテンシは
  2つの区間の合計になるため、ふつうは出口の自宅回線に近い入口ノードのほうが速くなります。
- 出口ノードとして信頼しやすいのは、SOCKS5、HTTP、Shadowsocks、Trojanです。Hysteria2、
  TUIC、WireGuardのようなUDPベースのプロトコルや、RealityやShadowTLSで偽装したものは、
  出口ノードとしては失敗しがちです。これはmihomoのドキュメントの助言です。

## トンネルではだめなのか

**トンネル**は、デバイスのポートをあるアドレスへ転送するもので、プロキシを
つなぐ機能ではありません。mihomoは`relay`グループも非推奨にしています。チェーンは
代わりにdialer proxy（`dialer-proxy`）を使います。古いプロファイルに`relay`グループが
残っている場合、Clashは**プロキシチェーン**で整えるよう求めます。

## プロファイルが元のまま動く場合 {#if-your-profile-runs-as-original}

サブスクリプションが**元のまま**動く場合は、ノードに直接dialer proxyを設定することも
できます。

1. ホーム左上のプロファイル名をタップして**プロファイルセンター**を開き、プロファイルの
   横のⓘをタップします。
2. **プロキシ**をタップし、そのノードをタップします。
3. **ルーティング**の**dialer proxy**をタップし、ノードかグループを選んで**保存**を
   タップします。

iPadでは、サイドバーの**プロファイル**からプロファイルセンターを開くこともできます。
Macでは、サイドバーの**プロファイル**をクリックし、プロファイル名をクリックしてから
**プロキシ**を開きます。変更すると、そのプロファイルはサブスクリプションで更新されなく
なります。

## YAMLで書く

出口ノードに`dialer-proxy`を置き、入口ノードかグループの名前を指定します。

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

詳しくは[dialer-proxyによるチェーン接続](/ja/guide/config/outbound/dialer-proxy)を
見てください。
