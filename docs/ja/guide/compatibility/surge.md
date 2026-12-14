---
title: ClashはSurgeと互換がありますか？
description: Surgeのプロファイルや、Snell、Shadowsocks、Trojan、WireGuardのノード、振り分けのポリシーをiOSのClashへ移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/surge
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/surge
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/surge
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"SurgeのプロファイルはどうやってClashに移しますか？","acceptedAnswer":{"@type":"Answer","text":"最も簡単なのは、プロバイダがmihomo形式で返すサブスクリプションURLを使うことです。それがなければ、Surgeのプロファイルにある設定を使ってノードをClashに追加し直し、プロキシグループとルールをClashで設定します。Surgeのモジュールは、貼り付けたリンクからClashのモジュールにインストールできます。"}},{"@type":"Question","name":"ClashはSurgeのSnellノードに対応していますか？","acceptedAnswer":{"@type":"Answer","text":"はい。Snellノードはmihomo形式のサブスクリプションURLや構成ファイルで取り込むことも、ノードエディタで手動で追加することもできます。"}}]}'
---

# ClashはSurgeと互換がありますか？

**両方のアプリが対応するノードはそのまま動き、Surgeのモジュールもそのままインストール
できます。プロキシグループとルールは、Clashで設定し直す必要があります。**

[Surgeは独自のプロファイル形式](https://manual.nssurge.com/getting-started/quick-start.html)
を使います。移行してもノードは接続でき、モジュールは貼り付けたリンクからインストール
できます。

## どのSurgeのノードを再利用できますか？

ClashはSnellに対応しており、ほかに両方のアプリが共通で扱えるプロトコルは次のとおりです。

- HTTPとSOCKS
- Shadowsocks
- VMessとTrojan
- WireGuard
- Snell

これらのノードは、mihomo形式のサブスクリプションURLや構成ファイルで取り込むことも、
サーバとプロトコルの設定を使ってノードエディタで手動で追加することもできます。

## 移行の手順

1. プロバイダにmihomo（Clash）形式のサブスクリプションURLを求め、Clashで
   **プロファイルを追加**から追加します。
2. Surgeのプロファイルしかない場合は、そのプロファイルの設定を使ってノードをClashに
   追加し直します。
3. SurgeのモジュールリンクをClashの**モジュールを追加**に貼り付けます。

## SurgeのモジュールはClashでどう動きますか？

Surgeのモジュール（`.sgmodule`）は、Clashの[モジュール](/ja/guide/modules)にそのまま
インストールできます。**モジュール**のページで**モジュールを追加**を選び、モジュール
リンクを貼り付けてください。

- **動くもの**：ルール、書き換え、ローカルマッピング、スクリプト、HTTPS復号の
  ホスト名（`[MITM]`）、`[Host]`、パネル
- **スキップされるもの**：`[Proxy]`と`[Proxy Group]`、そしてDNSスクリプト、
  ルールスクリプト、証明書の差し替え。モジュールの詳細の**スキップ**に、何が外れたかと
  その理由が出ます
- HTTPS復号が必要な部分は、証明書をインストールして信頼すると動き始めます

モジュールはiPhoneとiPadでは1.0.13以降、Macでは1.0.15以降で動きます。Apple TVは
対応していません。

## Clashで設定し直すもの {#what-to-configure-during-migration}

- プロキシグループと振り分けのルール。Clash自身のグループとルールで作り直します
- アプリの設定。使い方に合わせて整えます

プロトコルと設定が一致すれば、同じサーバにそのまま接続できます。

[互換性の概要](/ja/guide/compatibility)に戻る。
