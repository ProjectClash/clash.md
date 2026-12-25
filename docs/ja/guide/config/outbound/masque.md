---
title: MASQUE
---

# MASQUE {#masque}

通常のHTTPプロキシの認証情報ではなく、サービスが発行した鍵とアドレスを使います。h3-l4proxyには対応するサービスが必要で、UDPは使えません。このモードではudpをfalseにしてください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: masque
    server: proxy.example.com
    port: 443
    private-key: YOUR_BASE64_EC_PRIVATE_KEY
    public-key: SERVER_BASE64_PUBLIC_KEY
    ip: 10.10.0.2/32
    network: h3
    udp: true
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `private-key` | サービスが発行した、Base64形式のSEC1 EC秘密鍵（DER）です。WireGuardの鍵ではありません。 |
| `public-key` | リモート側の、Base64形式のECDSA公開鍵（PKIX DER）です。 |
| `ip` / `ipv6` | クライアントのトンネルアドレスです。CIDR形式でも書けます。 |
| `network` | IPトンネルにはh3またはh2を使います。h3-l4proxyは別の転送モードです。 |
| `sni` / `mtu` | サービスのTLS名とトンネルのMTUです。 |
| `remote-dns-resolve` / `dns` | このアウトバウンドの中で宛先を解決するときに使うDNSサーバです。 |
| `ip-stack` | このノードの中で使うネットワークスタックです。iOS／iPadOS版1.0.14、macOS版1.0.16、tvOS版1.0.17以降のClashでは、ネットワークスタックは1種類だけです。`mode`を`auto`、`gvisor`、`mips`のどれにしても通常どおり接続でき、そのスタックで動作します。この設定に効果がないことはアプリに表示されます。`congestion-controller`では、TCPの輻輳制御をcubic（既定）、reno、bbrから選びます。bbr3はbbrとして動作します。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/masque/)
