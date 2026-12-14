---
title: ClashはLoonと互換がありますか？
description: Loonのリモートプロファイル、ノード、プラグイン、書き換え、スクリプトのニーズをiOSのClashへ移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/loon
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/loon
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/loon
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"LoonのリモートプロファイルはClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"プロバイダがmihomo形式を返せるなら使えます。単体の共有リンクはプロファイルのカスタムノードに入れられます。Loon独自の形式で書かれたノードは、ノードエディタで手動で追加してください。"}},{"@type":"Question","name":"LoonのノードはClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"Shadowsocks、ShadowsocksR、VMess、VLESS、Trojan、HTTP、SOCKS、WireGuard、Hysteria2、AnyTLSなど、両方のアプリが対応するプロトコルは、設定が一致していればそのまま動きます。"}},{"@type":"Question","name":"Loonのプラグイン、書き換え、スクリプトはどう移しますか？","acceptedAnswer":{"@type":"Answer","text":"Loonのプラグインは、貼り付けたリンクからClashのモジュールにインストールされ、ルール、書き換え、スクリプトも動きます。"}}]}'
---

# ClashはLoonと互換がありますか？

**両方のアプリが対応するノードはそのまま動き、プラグインもそのままインストールできます。**

Loonはノード、ルール、書き換え、スクリプト、プラグインに独自の文法を使います。移行する
ときは、サブスクリプションとノードをClashが使える形式で取り込み、プラグインはモジュール
としてインストールしてください。

## どのLoonのノードを再利用できますか？

[Loonの公式のノード解説](https://nsloon.app/docs/Node/)によると、両方のアプリが対応する
プロトコルは次のとおりです。

- ShadowsocksとShadowsocksR
- VMessとVLESS
- Trojan
- HTTP / HTTPSとSOCKS5
- WireGuard
- Hysteria2
- AnyTLS

ノードを追加するときは、トランスポート、TLS、Reality、難読化、暗号化、認証、UDPの
オプションを合わせてください。そうすればすべて動きます。

## Loonのリモートプロファイルはどう移行しますか？

1. まず同じサブスクリプションURLをClashに追加してみてください（**プロファイルを追加**を
   選んで貼り付けます）。
2. 追加できない場合は、**ダウンロード元の識別**をFlClashかClash Vergeに切り替えて
   もう一度試します（[場所](/ja/guide/compatibility#how-remote-requests-identify-clash)）。
3. プロバイダがLoon専用の形式しか出さない場合は、mihomo（Clash）形式のサブスクリプション
   に切り替えてください。
4. ノードリンクを**プロファイルを追加 › ファイル › YAMLテキストを貼り付け**に貼り付けて
   プロファイルを作ります。すでにあるプロファイルに追加する場合は、そのプロファイルの
   **カスタムノード**に1つずつ貼り付けるか、ノードエディタで手動で追加します。

## Clashで設定し直すもの {#what-to-recreate-in-clash}

- ルールとプロキシグループ。Clash自身のルールとグループで作り直します
- Custom by JSで書いた接続。Clashが対応するプロトコルに移します
- アプリの設定、証明書、ローカルのデータ。使い方に合わせて整えます

## Loonのプラグインはどう取り込みますか？

Loonのプラグイン（`.plugin`または`.lpx`）は、Clashの[モジュール](/ja/guide/modules)に
そのままインストールできます。**モジュール**のページで**モジュールを追加**を選び、
プラグインのリンクを貼り付けてください。

- `[Argument]`はモジュールの詳細の**設定**になり、そこで変更できます
- ルール、書き換え、スクリプト、HTTPS復号のホスト名は、従来の文法でも条件付きの文法でも
  動きます
- `[General]`が受け付けるのは一部のキーだけです。たとえばプロキシを外すアドレスやDNS
  サーバなどです
- DNSスクリプトと証明書の差し替えはスキップされ、その理由はモジュールの詳細の
  **スキップ**に出ます

モジュールはiPhoneとiPadでは1.0.13以降、Macでは1.0.15以降で動きます。Apple TVは
対応していません。

## 同じサーバを使い続けられますか？

はい。両方のアプリがそのプロトコルに対応し、必要な設定がすべて一致していれば、同じ
ノードにそのまま接続できます。

[互換性の概要](/ja/guide/compatibility)に戻るか、[対応プロトコルの一覧](/ja/guide/protocols)
を見てください。
