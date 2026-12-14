---
title: ClashはStashと互換がありますか？
description: StashのClash YAML、リモートプロファイル、ノード、オーバーライド、スクリプト、ルールをiOSのClashへ移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/stash
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/stash
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/stash
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Stashの構成はClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"標準的なClashまたはmihomoの構成ファイルはそのまま取り込めます。Stashのオーバーライドは貼り付けたリンクからモジュールとしてインストールされ、HTTPS復号、書き換え、スクリプトも動きます。"}},{"@type":"Question","name":"StashのリモートプロファイルはClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"サブスクリプションURLが標準的なClashまたはmihomoの構成を返すなら使えます。同じURLをClashに追加してください。追加できない場合は、ダウンロード元の識別をFlClashかClash Vergeに切り替えて、もう一度試してください。"}}]}'
---

# ClashはStashと互換がありますか？

**標準的なClash / mihomoの構成とサブスクリプションURLは、そのままClashで動きます。**

Stashで使っているのが標準的なClashまたはmihomoの構成なら、Clashに取り込むだけでノード、
プロキシグループ、ルールが付いてきます。オーバーライドはモジュールとしてインストール
されます。

## そのまま移るもの

- 標準的なClash / mihomoの構成ファイル
- Clash / mihomoの構成を返すサブスクリプションURL
- ノード、プロキシプロバイダ、ルールプロバイダ
- プロキシグループ、レイテンシテスト、振り分けのルール
- DNSと、両方のアプリが対応するその他の設定

## 最短の移行手順

1. いまのStashの構成が使っているサブスクリプションURLをコピーします。
2. Clashで**プロファイルを追加**を選び、貼り付けます。
3. StashでローカルのYAMLファイルを使っている場合は、そのファイルをClashに取り込むか、
   システムの共有シートで送ります。
4. プロファイルを更新し、ノード、グループ、ルールがそろっているか確かめます。
5. 追加できない場合は、**ダウンロード元の識別**をFlClashかClash Vergeに切り替えて
   もう一度試します（[場所](/ja/guide/compatibility#how-remote-requests-identify-clash)）。

## Clashで設定し直すもの {#recreate-stash-features-in-clash}

- オーバーライド：下で説明するとおり、モジュールとしてインストールします
- 条件付き接続の動き、同期、リモート操作、アプリの設定：Clashで使いやすいように
  設定します

## Stashのオーバーライドはどう取り込みますか？

オーバーライドのファイル（`.stoverride`）は、Clashの[モジュール](/ja/guide/modules)に
そのままインストールできます。**モジュール**のページで**モジュールを追加**を選び、
オーバーライドのリンクを貼り付けてください。

- **動くもの**：ルールとルールプロバイダ、`http`以下のHTTPS復号・書き換え・スクリプト、
  スケジュールのスクリプト、DNSとhosts。タイルはモジュールの詳細のパネルになります
- **スキップされるもの**：オーバーライドが`proxies`で追加するノード。それらは構成の
  本体に書いてください
- `dns.enhanced-mode`のようにClash自身の設定と衝突する設定は、Clashに従います

Stashで複数のオーバーライドから構成を組み立てている場合は、それぞれを別のモジュールとして
追加してください。

モジュールはiPhoneとiPadでは1.0.13以降、Macでは1.0.15以降で動きます。Apple TVは
対応していません。

## 同じサーバを使い続けられますか？

はい。両方のアプリが同じ標準的なノードの構成を使っていれば、同じサーバにそのまま接続
できます。

[互換性の概要](/ja/guide/compatibility)に戻る。
