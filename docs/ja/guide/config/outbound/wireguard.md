---
title: WireGuard
---

# WireGuard

これはピアが1つの形です。ピアが複数ある場合は、各リモートのserver、port、public-key、
allowed-ipsをpeersの一覧に移し、クライアントのアドレスとprivate-keyはノードの階層に
残します。例の鍵は使う前に置き換えてください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

```yaml
proxies:
  - name: Node
    type: wireguard
    server: proxy.example.com
    port: 443
    ip: 10.10.0.2
    private-key: YOUR_BASE64_PRIVATE_KEY
    public-key: SERVER_BASE64_PUBLIC_KEY
    allowed-ips: [0.0.0.0/0]
    udp: true
```

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `ip` / `ipv6` | このクライアントに割り当てるトンネルのアドレス。 |
| `private-key` | クライアントの秘密鍵。Base64で符号化した32バイトの鍵です。 |
| `public-key` | 相手のピアの公開鍵。クライアントの公開鍵ではありません。 |
| `pre-shared-key` | サーバが設定している場合の追加のPSK。 |
| `allowed-ips` | このピアで運ぶ接続先の範囲。0.0.0.0/0はIPv4の全体です。 |
| `mtu` / `persistent-keepalive` | MTUをバイト、キープアライブの間隔を秒で指定。 |
| `remote-dns-resolve` / `dns` | このアウトバウンドの中で、トンネル経由で届くDNSサーバを使って解決を有効にします。 |
| `reserved` | 一部のサービス（Cloudflare WARPなど）が必要とする3バイトの予約値。Base64の文字列か、`[1, 2, 3]`のような3つの数の一覧で書きます。サービスが指定しない場合は省略してください。 |
| `amnezia-wg-option` | AmneziaWGのサーバでは、提供される`jc`、`jmin`、`jmax`、`s1`、`s2`、`h1`〜`h4`などの値を入れます。これがあるとノードはAmneziaWGとして接続するため、通常のWireGuardでは外してください。 |
| `refresh-server-ip-interval` | 動的DNS名のサーバで、そのアドレスを解決し直す間隔を秒で指定。ない場合は一度だけ解決します。 |
| `ip-stack` | このノードの中のネットワークスタック。iOS、iPadOS版1.0.14、macOS版1.0.16、tvOS版1.0.17以降はネットワークスタックが1つで、`mode`に`auto`、`gvisor`、`mips`のどれを書いてもこれまでどおり接続してそのスタックで動き、設定が効果を持たないことをアプリが知らせます。`congestion-controller`はTCPの輻輳制御で、cubic（既定）、reno、bbrから選び、bbr3はbbrとして動きます。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/wg/)。
