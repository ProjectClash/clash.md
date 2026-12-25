---
title: TrustTunnel
---

# TrustTunnel {#trusttunnel}

まず認証情報と証明書のホスト名を設定します。QUICの有効化や再利用の調整は、サーバの対応に合わせる場合だけ行ってください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: trusttunnel
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    sni: proxy.example.com
    udp: true
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `username` / `password` | サーバの認証情報です。 |
| `sni` | TLSのサーバ名です。 |
| `quic` | trueにするとQUICを有効にします。既定はfalseです。サーバが対応している必要があります。 |
| `health-check` | プロトコルのヘルスチェックを有効にします。 |
| `max-connections` / `min-streams` / `max-streams` | 接続の再利用に関する制限です。max-streamsは、ほかの2つと併用しないでください。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/trusttunnel/)。
