---
title: Clashはsing-boxと互換がありますか？
description: sing-boxのJSON構成や、VLESS、Trojan、Hysteria2、TUIC、AnyTLSのノードをiOSのClashへ移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/sing-box
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/compatibility/sing-box
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/sing-box
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"sing-boxのJSON構成はどうやってClashに移しますか？","acceptedAnswer":{"@type":"Answer","text":"Clashが使うのはmihomo形式の構成です。最も簡単なのは、プロバイダがmihomo形式で返すサブスクリプションURLを使うことです。それがなければ、ノードをClashに追加し直し、ルーティングとDNSのルールをClashで設定します。"}},{"@type":"Question","name":"sing-boxのノードはClashで動きますか？","acceptedAnswer":{"@type":"Answer","text":"Clashがそのプロトコルと設定に対応していれば動きます。よく使われるVLESS、Trojan、Hysteria2、TUIC、AnyTLSのノードはどれも使えます。"}}]}'
---

# Clashはsing-boxと互換がありますか？

**ノードはそのまま動きます。構成はmihomo形式に移します。**

sing-boxは[JSONの構成](https://sing-box.sagernet.org/configuration/)を使い、Clashは
mihomo形式の構成を使います。移行してもノードは接続でき、ルーティングとDNSのルールは
Clashで設定し直します。

## どのsing-boxのノードを再利用できますか？

設定が一致していれば、次のよく使われるプロトコルはClashへ移せます。

- VLESS
- Trojan
- Shadowsocks
- Hysteria2
- TUIC
- AnyTLS
- WireGuard
- SSH

[プロトコルの一覧](/ja/guide/protocols)も見てください。

## 最短の移行手順

1. プロバイダにmihomo（Clash）形式のサブスクリプションURLを求め、Clashで
   **プロファイルを追加**から追加します。
2. `ss://`、`vless://`、`trojan://`のような単体の共有リンクしかない場合は、
   **プロファイルを追加 › ファイル › YAMLテキストを貼り付け**に貼り付けてプロファイルを
   作ります。すでにあるプロファイルに追加する場合は、そのプロファイルの**カスタムノード**に
   1つずつ貼り付けるか、ノードエディタで手動で追加します。
3. sing-boxの構成にしかなかったルーティングとDNSのルールは、Clashで設定し直します。

## Clashで設定し直すもの {#what-to-configure-during-migration}

- sing-boxの構成の`route`と`dns`にあるルーティングとDNSのルール
- 実験的なオプション。Clashの対応する安定した機能を使ってください
- インターフェースとシステムの設定

プロトコル、トランスポート、TLS、認証などの設定がすべて一致していれば、同じサーバに
そのまま接続できます。

[互換性の概要](/ja/guide/compatibility)に戻る。
