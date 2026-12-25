---
title: WireGuard
---

# WireGuard {#wireguard}

これはピアが1つの場合の書き方です。ピアが複数ある場合は、リモートごとのserver、port、public-key、allowed-ipsをpeersリストに移し、クライアントのアドレスとprivate-keyはノードの階層に残します。使う前に、例の鍵を必ず置き換えてください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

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

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `ip` / `ipv6` | このクライアントに割り当てられたトンネルアドレスです。 |
| `private-key` | クライアントの秘密鍵です。32バイトの鍵をBase64で指定します。 |
| `public-key` | リモートのピアの公開鍵です。クライアントの公開鍵ではありません。 |
| `pre-shared-key` | サーバで設定されている場合に指定する、追加のPSKです。 |
| `allowed-ips` | このピアが運ぶ宛先の範囲です。0.0.0.0/0はIPv4全体を対象にします。 |
| `mtu` / `persistent-keepalive` | MTU（バイト）とKeep-Aliveの間隔（秒）です。 |
| `remote-dns-resolve` / `dns` | このアウトバウンドの中での名前解決を有効にし、トンネル経由で到達できるDNSサーバを指定します。 |
| `reserved` | 一部のサービス（Cloudflare WARPなど）が必要とする3バイトの予約値です。Base64の文字列か、`[1, 2, 3]`のような3つの数字のリストで指定します。サービスから渡されていない場合は省略します。 |
| `amnezia-wg-option` | AmneziaWGサーバでは、`jc`、`jmin`、`jmax`、`s1`、`s2`、`h1`–`h4`など、サーバから渡された値を入力します。この項目があるとノードはAmneziaWGとして接続するため、通常のWireGuardでは書かないでください。 |
| `refresh-server-ip-interval` | サーバがダイナミックDNSの名前を使う場合に、アドレスを解決し直す間隔（秒）です。指定しないと、解決は一度だけです。 |
| `ip-stack` | このノードの中で使うネットワークスタックです。iOS／iPadOS版1.0.14、macOS版1.0.16、tvOS版1.0.17以降のClashでは、ネットワークスタックは1種類だけです。`mode`を`auto`、`gvisor`、`mips`のどれにしても通常どおり接続でき、そのスタックで動作します。この設定に効果がないことはアプリに表示されます。`congestion-controller`では、TCPの輻輳制御をcubic（既定）、reno、bbrから選びます。bbr3はbbrとして動作します。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/wg/)
