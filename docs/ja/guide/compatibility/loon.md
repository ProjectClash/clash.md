---
title: ClashはLoonと互換性がありますか？
description: Loonのリモートプロファイル、ノード、プラグイン、書き換え、スクリプトをiOS版Clashに移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/loon
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/loon
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"LoonのリモートプロファイルをClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"はい。プロキシ事業者がmihomo形式を配信できれば使えます。個別の共有リンクは、「プロキシ」を開き、右上の+をタップして貼り付けます。Loon独自の形式で書かれたノードは、ノードエディタで手動で追加してください。"}},{"@type":"Question","name":"LoonのノードをClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"Shadowsocks、ShadowsocksR、VMess、VLESS、Trojan、HTTP、SOCKS、WireGuard、Hysteria2、AnyTLSなど、両方のアプリが対応するプロトコルは、設定が一致していれば引き続き使えます。"}},{"@type":"Question","name":"Loonのプラグイン、書き換え、スクリプトはどう移しますか？","acceptedAnswer":{"@type":"Answer","text":"Loonのプラグインは、リンクを貼り付ければClashのモジュールにインストールでき、ルール、書き換え、スクリプトが動作します。"}}]}'
---

# ClashはLoonと互換性がありますか？ {#is-clash-compatible-with-loon}

**両方のアプリが対応するノードは引き続き使え、プラグインは直接インストールできます。**

Loonには、ノード、ルール、書き換え、スクリプト、プラグインに独自の構文があります。移行するときは、サブスクリプションとノードをClashで使える形式で用意し、プラグインはモジュールとしてインストールしてください。

## 引き続き使えるLoonのノードは？ {#which-loon-nodes-can-be-reused}

[Loon公式のノードのドキュメント](https://nsloon.app/docs/Node/)によると、両方のアプリが対応するプロトコルは次のとおりです。

- ShadowsocksとShadowsocksR
- VMessとVLESS
- Trojan
- HTTP / HTTPSとSOCKS5
- WireGuard
- Hysteria2
- AnyTLS

ノードを追加するときは、トランスポート、TLS、Reality、難読化、暗号化、認証、UDPの各オプションを、そのノードの設定に合わせてください。設定が合っていれば、すべて正しく動きます。

## Loonのリモートプロファイルを移行するには？ {#how-do-i-migrate-a-loon-remote-profile}

1. まず、同じサブスクリプションURLをClashに追加してみます（**プロファイルを追加**を選んで貼り付け）。
2. 追加できないときは、**ダウンロード識別子**をFlClashまたはClash Vergeに切り替えて、もう一度試します（[設定の場所](/ja/guide/compatibility#how-remote-requests-identify-clash)）。
3. プロキシ事業者のURLがLoon専用形式の場合は、mihomo（Clash）形式のサブスクリプションに切り替えます。
4. ノードリンクは**プロファイルを追加（＋） › カスタムノードを使う › ファイル › YAMLのテキストを貼り付け**（Macでは2番目が**ソースを追加**）に貼り付けて、プロファイルを作成します。iPhoneとiPadで先にノードの一覧が表示された場合は、いちばん下までスクロールして**ノードを作成**をタップし、**ファイル**を選びます。使用中のプロファイルに追加するには、**プロキシ**を開き、右上の+をタップしてリンクを貼り付けます（Macでは+をクリックし、**共有リンクから追加…**を選びます）。ノードエディタで手動で追加することもできます。

## Clashで設定し直すもの {#what-to-recreate-in-clash}

- ルールとプロキシグループ：Clashのルールとグループで作り直します
- Custom by JSで書いた接続：Clashが対応するプロトコルに移します
- アプリの設定、証明書、ローカルデータ：好みに合わせて設定します

## Loonのプラグインを読み込むには？ {#how-do-i-import-loon-plugins}

Loonのプラグイン（`.plugin`または`.lpx`）は、Clashの[モジュール](/ja/guide/modules)に直接インストールできます。**モジュール**ページで**モジュールを追加**を選び、プラグインのリンクを貼り付けてください。

- `[Argument]`はモジュールの詳細の**設定**になり、そこで変更できます。
- ルール、書き換え、スクリプト、HTTPS復号の対象ホスト名は、従来の構文でも条件付きの構文でも動作します。
- `[Host]`の`ssid:`は、[SSIDで振り分ける](/ja/guide/config/rules#route-by-ssid)に記載のプラットフォームで動作します。
- `[General]`で使えるのは、プロキシを通さないアドレスやDNSサーバなど、一部のキーだけです。
- DNSスクリプトと証明書の差し替えはスキップされます。理由はモジュールの詳細の**スキップ**で確認できます。

モジュールは、iPhoneとiPadでは1.0.13以降、Macでは1.0.15以降で使えます。Apple TVは対応していません。

## 同じサーバを使い続けられますか？ {#can-i-keep-using-the-same-server}

はい。両方のアプリがそのプロトコルに対応し、必要な設定がすべて一致していれば、同じノードにそのまま接続できます。

[互換性の概要](/ja/guide/compatibility)に戻るか、[対応プロトコルの一覧](/ja/guide/protocols)をご覧ください。
