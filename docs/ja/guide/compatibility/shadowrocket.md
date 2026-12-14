---
title: ClashはShadowrocketと互換がありますか？
description: Shadowrocketのリモートプロファイル、QRコード、ノードのパラメータ、ルール、モジュールのニーズをiOSのClashへ移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/shadowrocket
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/shadowrocket
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/shadowrocket
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"ShadowrocketのリモートプロファイルはClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"はい。Shadowrocketで使っているサブスクリプションURLをClashに追加してください。mihomo形式とBase64のノード一覧のどちらも使えます。追加できない場合は、ダウンロード元の識別をFlClashかClash Vergeに切り替えて、もう一度試してください。"}},{"@type":"Question","name":"ss://などのShadowrocketのノード情報はClashでどう使いますか？","acceptedAnswer":{"@type":"Answer","text":"ノードリンクやBase64のノード一覧は、プロファイルを追加 › ファイル › YAMLテキストを貼り付けに貼り付けてプロファイルを作ります。すでにあるプロファイルに追加する場合は、そのプロファイルのカスタムノードに貼り付けます。サブスクリプションURLのQRコードはそのまま読み取れます。"}},{"@type":"Question","name":"Shadowrocketのルールとモジュールはどう移しますか？","acceptedAnswer":{"@type":"Answer","text":"モジュールは貼り付けたリンクからClashのモジュールにインストールできます。ルールはClashのルールで設定し直す必要があります。"}}]}'
---

# ClashはShadowrocketと互換がありますか？

**サブスクリプションも、よく使うノードも、モジュールも、そのまま動きます。**

Shadowrocketで使っているサブスクリプションURLは、mihomo形式でもBase64のノード一覧でも、
そのままClashで動きます。プロトコルと設定が一致していれば、同じサーバにこれまでと
同じように接続できます。

## Shadowrocketのリモートプロファイルはどう取り込みますか？

1. Shadowrocketで使っているサブスクリプションURLをコピーします。
2. Clashで**プロファイルを追加**を選び、貼り付けます。
3. プロファイルを更新し、ノードとプロキシグループがそろっているか確かめます。
4. 追加できない場合は、**ダウンロード元の識別**をFlClashかClash Vergeに切り替えて
   もう一度試します（[場所](/ja/guide/compatibility#how-remote-requests-identify-clash)）。
5. レイテンシを測り、ノードを選んで接続します。

## 共有リンクとQRコードの使い方

- **サブスクリプションのQRコード、`sub://`のコード、`shadowrocket://add/`の
  サブスクリプションリンク**：Clashで読み取るか、**プロファイルを追加**に貼り付けます。
- **ノードリンク**（`ss://`、`ssr://`、`vmess://`、`vless://`、`trojan://`、
  `hysteria2://`、`tuic://`、`anytls://`など）と**Base64のノード一覧**：
  **プロファイルを追加 › ファイル › YAMLテキストを貼り付け**に貼り付けてプロファイルを
  作ります。Clashが使えないノードはスキップされます。すでにあるプロファイルに追加する
  場合は、そのプロファイルの**カスタムノード**に1つずつ貼り付けます。

## Shadowrocketの書き出しを取り込めますか？

はい。Shadowrocketから書き出した`.conf`は、**プロファイルを追加 › ファイル**から
取り込めます。ノードが既定のルールとともに取り込まれます。

- Shadowrocketのグループとルールは付いてきません。Clashで設定し直してください。
- vless、hysteria2、tuic、wireguardのノードは取り込まれません。それらのノードの共有
  リンクを使ってください。
- ルールだけでノードのない`.conf`は取り込めません。

## Shadowrocketのモジュールはどう取り込みますか？

Shadowrocketのモジュール（`.module`または`.sgmodule`）は、Clashの
[モジュール](/ja/guide/modules)にそのままインストールできます。**モジュール**の
ページで**モジュールを追加**を選び、モジュールリンクを貼り付けてください。

- **動くもの**：ルール、書き換え、ローカルマッピング、スクリプト、HTTPS復号の
  ホスト名（`[MITM]`）、パネル
- **スキップされるもの**：ノードやプロキシグループを追加する行、そしてDNSスクリプト、
  ルールスクリプト、証明書の差し替え。理由はモジュールの詳細の**スキップ**に出ます
- HTTPS復号が必要な部分は、証明書をインストールして信頼すると動き始めます

モジュールはiPhoneとiPadでは1.0.13以降、Macでは1.0.15以降で動きます。Apple TVは
対応していません。

## Clashで設定し直すもの {#what-to-recreate-in-clash}

- 振り分けのルール。Clashのルールとして作り直します
- ノードのグループとシナリオ。使いやすいように組み直します
- バックアップ。Clash自身のプロファイル管理とバックアップで扱います

## ノードを手動で追加する {#use-standalone-node-parameters}

共有リンクが使えない場合は、Shadowrocketでそのノードのサーバ、ポート、認証、TLS、
トランスポートの設定を調べ、Clashのノードエディタで入力してください。

## 同じサーバを使い続けられますか？

Clashがそのプロトコルに対応し、プロトコルのバージョン、トランスポート、TLS、認証などの
設定がすべて一致していれば使えます。

[互換性の概要](/ja/guide/compatibility)に戻るか、[対応プロトコルの一覧](/ja/guide/protocols)
を見てください。
