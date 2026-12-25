---
title: ShadowQUIC
---

# ShadowQUIC {#shadowquic}

ShadowQUICにはJLS認証が含まれているため、jls-optsを別に書く必要はありません。ウィンドウとストリーム数は既定のまま、0-RTTをオフにした状態で、まず接続できることを確認してください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: shadowquic
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    sni: proxy.example.com
    alpn: [h3]
    zero-rtt: false
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `username` / `password` | ShadowQUICの認証情報です。 |
| `quic-versions` | QUICのバージョンのリストです。v1またはv2をサーバに合わせて指定します。 |
| `udp-over-stream` | UDPをストリームで運ぶかどうかです。既定はfalseです。 |
| `zero-rtt` | early dataを有効にします。例では無効にしています。 |
| `keep-alive-interval` | Keep-Aliveの間隔（ミリ秒）です。 |
| `congestion-controller` | cubic、new_reno、bbr、bbr_meta_v1のいずれかです。省略するとnew_renoになります。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/shadowquic/)。
