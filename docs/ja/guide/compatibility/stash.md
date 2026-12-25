---
title: ClashはStashと互換性がありますか？
description: StashのClash YAML、リモートプロファイル、ノード、オーバーライド、スクリプト、ルールをiOS版Clashに移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/stash
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/stash
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Stashの構成をClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"標準のClashまたはmihomoの構成ファイルは、直接読み込めます。Stashのオーバーライドは、リンクを貼り付ければモジュールとしてインストールでき、HTTPS復号、書き換え、スクリプトがすべて動作します。"}},{"@type":"Question","name":"StashのリモートプロファイルをClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"はい。サブスクリプションURLが標準のClashまたはmihomoの構成を配信していれば使えます。同じURLをClashに追加してください。追加できないときは、ダウンロード識別子をFlClashまたはClash Vergeに切り替えて、もう一度お試しください。"}}]}'
---

# ClashはStashと互換性がありますか？ {#is-clash-compatible-with-stash}

**標準のClash / mihomo構成とサブスクリプションURLは、そのままClashで使えます。**

Stashで使っているのが標準のClashまたはmihomoの構成なら、Clashに読み込むだけで、ノード、プロキシグループ、ルールも一緒に移ります。オーバーライドはモジュールとしてインストールします。

## そのまま移せるものは？ {#what-moves-directly}

- 標準のClash / mihomo構成ファイル
- Clash / mihomo構成を配信するサブスクリプションURL
- ノード、プロキシプロバイダ、ルールプロバイダ
- プロキシグループ、レイテンシテスト、ルーティングルール
- DNSと、両方のアプリが対応するその他の設定

## いちばん早い移行方法 {#fastest-migration-path}

1. 今のStashの構成が使っているサブスクリプションURLをコピーします。
2. Clashで**プロファイルを追加**を選び、貼り付けます。
3. StashでローカルのYAMLファイルを使っているなら、そのファイルをClashに読み込むか、システムの共有シートから送ります。
4. プロファイルを更新し、ノード、グループ、ルールが揃っているか確認します。
5. 追加できないときは、**ダウンロード識別子**をFlClashまたはClash Vergeに切り替えて、もう一度試します（[設定の場所](/ja/guide/compatibility#how-remote-requests-identify-clash)）。

## Clashで設定し直すもの {#recreate-stash-features-in-clash}

- オーバーライド：下の手順で、モジュールとしてインストールします
- オンデマンドの動作、同期、リモート操作、アプリの設定：Clashで好みに合わせて設定します

## Stashのオーバーライドを読み込むには？ {#how-do-i-import-stash-overrides}

オーバーライドファイル（`.stoverride`）は、Clashの[モジュール](/ja/guide/modules)に直接インストールできます。**モジュール**ページで**モジュールを追加**を選び、オーバーライドのリンクを貼り付けてください。

- **使えるもの**：ルールとルールプロバイダ、`http`以下のHTTPS復号・書き換え・スクリプト、定期実行のスクリプト、DNSとhosts。タイルはモジュールの詳細でパネルになります。
- **スキップされるもの**：オーバーライドが`proxies`で追加するノード。構成そのものに書いてください。
- `dns.enhanced-mode`のようにClash自身の設定と競合するものは、Clashの設定が優先されます。

Stashで複数のオーバーライドから構成を組み立てている場合は、それぞれを個別のモジュールとして追加してください。

モジュールは、iPhoneとiPadでは1.0.13以降、Macでは1.0.15以降で使えます。Apple TVは対応していません。

## 同じサーバを使い続けられますか？ {#can-i-keep-using-the-same-server}

はい。両方のアプリで同じ標準のノード構成を使っていれば、同じサーバにそのまま接続できます。

[互換性の概要](/ja/guide/compatibility)に戻る。
