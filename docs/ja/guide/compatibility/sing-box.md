---
title: Clashはsing-boxと互換性がありますか？
description: sing-boxのJSON構成と、VLESS、Trojan、Hysteria2、TUIC、AnyTLS、NaiveProxyのノードをClashに移す方法を説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/compatibility/sing-box
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/sing-box
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"sing-boxのJSON構成をClashに移すには？","acceptedAnswer":{"@type":"Answer","text":"Clashはmihomo形式の構成を使います。いちばん簡単なのは、プロキシ事業者のmihomo形式のサブスクリプションURLを使う方法です。ない場合は、sing-boxの構成全体をClashに貼り付けてノードを読み込み、振り分けとDNSのルールをClashで設定してください。"}},{"@type":"Question","name":"sing-boxのノードはClashで使えますか？","acceptedAnswer":{"@type":"Answer","text":"はい。Clashがそのプロトコルと設定に対応していれば使えます。VLESS、Trojan、Hysteria2、TUIC、AnyTLS、NaiveProxyの一般的なノードはいずれも使えます。"}}]}'
---

# Clashはsing-boxと互換性がありますか？ {#is-clash-compatible-with-sing-box}

**ノードは直接読み込めます。振り分けとDNSのルールは設定し直してください。**

sing-boxは[JSON構成](https://sing-box.sagernet.org/configuration/)を、Clashはmihomo形式の構成を使います。移行後もノードには接続できます。振り分けとDNSのルールは、Clashで設定し直します。

## 引き続き使えるsing-boxのノードは？ {#which-sing-box-nodes-can-be-reused}

設定が一致していれば、次の一般的なプロトコルをClashでも使えます。

- VLESS
- Trojan
- Shadowsocks
- Hysteria2
- TUIC
- AnyTLS
- [NaiveProxy](/ja/guide/config/outbound/naive)（バージョン1.0.22以降）
- WireGuard
- SSH

[対応プロトコルの一覧](/ja/guide/protocols)もご覧ください。

## いちばん早い移行方法 {#fastest-migration-path}

1. プロキシ事業者にmihomo（Clash）形式のサブスクリプションURLがあるか問い合わせ、Clashの**プロファイルを追加**で追加します。
2. sing-boxのJSON構成があるなら、[下の手順](#json)でノードを読み込みます。
3. `ss://`、`vless://`、`trojan://`などの共有リンクしかないなら、**プロファイルを追加（＋） › カスタムノードを使う › ファイル › YAMLのテキストを貼り付け**（Macでは2番目が**ソースを追加**）に貼り付けて、プロファイルを作成します。使用中のプロファイルに追加するには、**プロキシ**を開き、右上の+をタップしてリンクを貼り付けます（Macでは+をクリックし、**共有リンクから追加…**を選びます）。ノードエディタで手動で追加することもできます。
4. sing-boxの構成にしかない振り分けとDNSのルールを、Clashで設定し直します。

## sing-boxのJSONを読み込む {#json}

1. sing-boxの構成を開き、すべてコピーします。`dns`や`route`などのセクションは残したままでかまいません。コメント（`//`や`#`）がある場合は、先に削除してください。コメント付きのファイルは読み込めません。
2. **プロファイルを追加（＋） › カスタムノードを使う › ファイル › YAMLのテキストを貼り付け**（Macでは2番目が**ソースを追加**）に貼り付けて、プロファイルを作成します。同じページでファイルを選ぶこともできます。iPhoneとiPadで先にノードの一覧が表示された場合は、いちばん下までスクロールして**ノードを作成**をタップし、**ファイル**を選びます。

iPhoneとiPadの1.0.22（269）より前、Macの1.0.22（222）より前のバージョンでは、先に`outbounds`の部分だけを残し、波かっこで囲んでください：`{ "outbounds": [ … ] }`

プロキシ事業者のURLがsing-boxの構成を配信している場合は、そのURLを**プロファイルを追加**で追加します。Apple TVでは、**ルール**を「デフォルトのルール」または「おまかせルール」にしてください。「プロファイル本来のルール」では、プロファイルにノードが入りません。

- **読み込まれるもの**：Shadowsocks、VMess、VLESS、Trojan、Hysteria、Hysteria2、AnyTLS、NaiveProxy、SOCKS、HTTP、SSH。
- **スキップされるもの**：TUIC、WireGuard、その他の種類。共有リンクを使うか、手動で追加してください。
- **ノードに接続できないとき**：Hysteria2の難読化など、一部の設定は引き継がれません。元の構成を確認し、ノードエディタで入力してください。

V2RayのJSON構成も、全体を同じ方法で読み込めます。

## Clashで設定し直すもの {#what-to-configure-during-migration}

- sing-boxの構成の`route`と`dns`にある、振り分けとDNSのルール
- 試験的なオプション：Clashにある、同じ役割の安定版の機能を使います
- インターフェースとシステムの設定

プロトコル、トランスポート、TLS、認証などの設定がすべて一致していれば、同じサーバにそのまま接続できます。

[互換性の概要](/ja/guide/compatibility)に戻る。
