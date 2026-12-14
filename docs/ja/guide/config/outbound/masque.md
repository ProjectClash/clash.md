---
title: MASQUE
---

# MASQUE

通常のHTTPプロキシの認証情報ではなく、サービスが発行した鍵とアドレスを使ってください。
h3-l4proxyは対応するサービスが必要で、UDPに対応していません。そのモードではudpをfalseに
してください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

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

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `private-key` | サービスが発行した、DER形式のBase64のSEC1 EC秘密鍵。WireGuardの鍵ではありません。 |
| `public-key` | 相手の、PKIX DER形式のBase64のECDSA公開鍵。 |
| `ip` / `ipv6` | クライアントのトンネルのアドレス。CIDR形式でも構いません。 |
| `network` | IPトンネルならh3かh2。h3-l4proxyは別の転送のモードを選びます。 |
| `sni` / `mtu` | サービスのTLSの名前とトンネルのMTU。 |
| `remote-dns-resolve` / `dns` | このアウトバウンドの中で接続先を解決するDNSサーバ。 |
| `ip-stack` | このノードの中のネットワークスタック。iOS、iPadOS版1.0.14、macOS版1.0.16、tvOS版1.0.17以降はネットワークスタックが1つで、`mode`に`auto`、`gvisor`、`mips`のどれを書いてもこれまでどおり接続してそのスタックで動き、設定が効果を持たないことをアプリが知らせます。`congestion-controller`はTCPの輻輳制御で、cubic（既定）、reno、bbrから選び、bbr3はbbrとして動きます。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/masque/)。
