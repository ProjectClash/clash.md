---
title: ClashはShadowrocketと互換性がありますか？
description: Shadowrocketのリモートプロファイル、QRコード、ノードのパラメータ、ルール、モジュールをiOS版Clashに移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/shadowrocket
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/shadowrocket
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"ShadowrocketのリモートプロファイルをClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"はい。ShadowrocketのサブスクリプションURLをClashに追加してください。mihomo形式もBase64のノードリストも使えます。追加できないときは、ダウンロード識別子をFlClashまたはClash Vergeに切り替えて、もう一度お試しください。"}},{"@type":"Question","name":"ss://などのShadowrocketのノードをClashで使うには？","acceptedAnswer":{"@type":"Answer","text":"ノードリンクとBase64のノードリストは、プロファイルを追加（＋） › カスタムノードを使う › ファイル › YAMLのテキストを貼り付け（Macでは2番目がソースを追加）に貼り付けて、プロファイルを作成します。使用中のプロファイルに追加するには、プロキシを開き、右上の+をタップしてリンクを貼り付けます（Macでは+をクリックし、共有リンクから追加…を選びます）。サブスクリプションURLのQRコードは、そのまま読み取れます。"}},{"@type":"Question","name":"Shadowrocketのルールとモジュールはどう移しますか？","acceptedAnswer":{"@type":"Answer","text":"モジュールは、リンクを貼り付ければClashのモジュールにインストールできます。ルールはClashのルールで設定し直す必要があります。"}}]}'
---

# ClashはShadowrocketと互換性がありますか？ {#is-clash-compatible-with-shadowrocket}

**サブスクリプションも、一般的なノードも、モジュールも、引き続き使えます。**

Shadowrocketで使っているサブスクリプションURLは、mihomo形式でもBase64のノードリストでも、そのままClashで使えます。プロトコルと設定が一致していれば、同じサーバにこれまでどおり接続できます。

## Shadowrocketのリモートプロファイルを読み込むには？ {#how-do-i-import-a-shadowrocket-remote-profile}

1. Shadowrocketで使っているサブスクリプションURLをコピーします。
2. Clashで**プロファイルを追加**を選び、貼り付けます。
3. プロファイルを更新し、ノードが揃っているか確認します。
4. 追加できないときは、**ダウンロード識別子**をFlClashまたはClash Vergeに切り替えて、もう一度試します（[設定の場所](/ja/guide/compatibility#how-remote-requests-identify-clash)）。
5. レイテンシをテストし、ノードを選んで接続します。

## 共有リンクとQRコードの使い方 {#how-to-use-share-links-and-qr-codes}

- **サブスクリプションのQRコード、`sub://`のコード、`shadowrocket://add/`のサブスクリプションリンク**：Clashで読み取るか、**プロファイルを追加**に貼り付けます。
- **ノードリンク**（`ss://`、`ssr://`、`vmess://`、`vless://`、`trojan://`、`hysteria2://`、`tuic://`、`anytls://`、`naive+https://`など）**とBase64のノードリスト**：**プロファイルを追加（＋） › カスタムノードを使う › ファイル › YAMLのテキストを貼り付け**（Macでは2番目が**ソースを追加**）に貼り付けて、プロファイルを作成します。Clashで使えないノードはスキップされます。iPhoneとiPadで先にノードの一覧が表示された場合は、いちばん下までスクロールして**ノードを作成**をタップし、**ファイル**を選びます。使用中のプロファイルに追加するには、**プロキシ**を開き、右上の+をタップしてリンクを貼り付けます（Macでは+をクリックし、**共有リンクから追加…**を選びます）。

## Shadowrocketから書き出したファイルを読み込めますか？ {#conf}

はい。`.conf`のノードが、デフォルトのルールで読み込まれます。

- **iPhoneとiPad**：**プロファイルを追加（＋） › ファイルを読み込む**で`.conf`を選びます。
- **Mac**：**プロファイル**ページの**プロファイルを追加**カードで**読み込む**をクリックし、`.conf`を選びます。

ファイルを選べないときは、先にClashを1.0.22に更新してください。

知っておきたいこと：

- Shadowrocketのグループとルールは引き継がれません。Clashで設定し直してください。
- 読み込めるのは、Shadowsocks、Trojan、VMess、Snell、HTTP、SOCKS5のノードです。ほかのノードは、共有リンクを使ってください。
- ルールだけでノードのない`.conf`は読み込めません。

## Shadowrocketのモジュールを読み込むには？ {#how-do-i-import-shadowrocket-modules}

Shadowrocketのモジュール（`.module`または`.sgmodule`）は、Clashの[モジュール](/ja/guide/modules)に直接インストールできます。**モジュール**ページで**モジュールを追加**を選び、モジュールのリンクを貼り付けてください。

- **使えるもの**：ルール、書き換え、ローカルマッピング、スクリプト、HTTPS復号の対象ホスト名（`[MITM]`）、パネル。
- **スキップされるもの**：ノードやプロキシグループを追加する行、DNSスクリプト、ルールスクリプト、証明書の差し替え。理由はモジュールの詳細の**スキップ**で確認できます。
- HTTPS復号が必要な機能は、証明書をインストールして信頼すると動作します。

モジュールは、iPhoneとiPadでは1.0.13以降、Macでは1.0.15以降で使えます。Apple TVは対応していません。

## Clashで設定し直すもの {#what-to-recreate-in-clash}

- ルーティングルール：Clashのルールで作り直します
- ノードのグループと利用シーン：好みに合わせて整理します
- バックアップ：Clashのプロファイル管理とバックアップを使います

## ノードを手動で追加する {#use-standalone-node-parameters}

共有リンクが使えないときは、Shadowrocketでノードのサーバ、ポート、認証、TLS、トランスポートの設定を確認し、Clashのノードエディタに入力します。

## 同じサーバを使い続けられますか？ {#can-i-keep-using-the-same-server}

はい。Clashがそのプロトコルに対応し、プロトコルのバージョン、トランスポート、TLS、認証などの設定がすべて一致していれば使えます。

[互換性の概要](/ja/guide/compatibility)に戻るか、[対応プロトコルの一覧](/ja/guide/protocols)をご覧ください。
