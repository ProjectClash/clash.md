---
title: ClashはSurgeと互換性がありますか？
description: Surgeのプロファイル、Snell、Shadowsocks、Trojan、WireGuardのノード、振り分けポリシーをiOS版Clashに移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/surge
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/surge
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"SurgeのプロファイルをClashに移すには？","acceptedAnswer":{"@type":"Answer","text":"いちばん簡単なのは、プロキシ事業者のmihomo形式のサブスクリプションURLを使う方法です。ない場合は、Surgeのプロファイルの設定を見ながらノードをClashに追加し直し、プロキシグループとルールをClashで設定してください。Surgeのモジュールは、リンクを貼り付ければClashのモジュールにインストールできます。"}},{"@type":"Question","name":"ClashはSurgeのSnellノードに対応していますか？","acceptedAnswer":{"@type":"Answer","text":"はい。Snellノードは、mihomo形式のサブスクリプションURLや構成ファイルで読み込めるほか、ノードエディタで手動で追加することもできます。"}}]}'
---

# ClashはSurgeと互換性がありますか？ {#is-clash-compatible-with-surge}

**両方のアプリが対応するノードは引き続き使え、Surgeのモジュールは直接インストールできます。プロキシグループとルールは、Clashで設定し直す必要があります。**

[Surgeは独自のプロファイル形式を使います](https://manual.nssurge.com/getting-started/quick-start.html)。移行後もノードには接続でき、モジュールはリンクを貼り付ければインストールできます。

## 引き続き使えるSurgeのノードは？ {#which-surge-nodes-can-be-reused}

次のプロトコルは、両方のアプリで使えます。

- HTTPとSOCKS
- Shadowsocks
- VMessとTrojan
- WireGuard
- Snell

これらのノードは、mihomo形式のサブスクリプションURLや構成ファイルで読み込めます。サーバとプロトコルの設定を見ながら、ノードエディタで手動で追加することもできます。

## 移行の手順 {#how-to-migrate}

1. プロキシ事業者にmihomo（Clash）形式のサブスクリプションURLがあるか問い合わせ、Clashの**プロファイルを追加**で追加します。
2. Surgeのプロファイルしかないなら、その設定を見ながらClashでノードを追加し直します。
3. Surgeのモジュールのリンクを、Clashの**モジュールを追加**に貼り付けます。

## SurgeのモジュールをClashで使うには？ {#how-do-surge-modules-work-in-clash}

Surgeのモジュール（`.sgmodule`）は、Clashの[モジュール](/ja/guide/modules)に直接インストールできます。**モジュール**ページで**モジュールを追加**を選び、モジュールのリンクを貼り付けてください。

- **使えるもの**：ルール、書き換え、ローカルマッピング、スクリプト、HTTPS復号の対象ホスト名（`[MITM]`）、`[Host]`、パネル。
- **スキップされるもの**：`[Proxy]`と`[Proxy Group]`、DNSスクリプト、ルールスクリプト、証明書の差し替え。何がなぜ除外されたかは、モジュールの詳細の**スキップ**で確認できます。
- SSIDやBSSIDを使う`SUBNET`ルールは、[SSIDで振り分ける](/ja/guide/config/rules#route-by-ssid)に記載のプラットフォームで動作します。`[SSID Setting]`はスキップされます。
- HTTPS復号が必要な機能は、証明書をインストールして信頼すると動作します。

モジュールは、iPhoneとiPadでは1.0.13以降、Macでは1.0.15以降で使えます。Apple TVは対応していません。

## Clashで設定し直すもの {#what-to-configure-during-migration}

- プロキシグループとルーティングルール：Clashのグループとルールで作り直します
- アプリの設定：使い方に合わせて設定します

プロトコルと設定が一致していれば、同じサーバにそのまま接続できます。

[互換性の概要](/ja/guide/compatibility)に戻る。
