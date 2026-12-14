---
title: TrustTunnel
---

# TrustTunnel

まず認証情報と証明書のホスト名から始め、QUICや再利用の調整は、サーバの対応に合わせて
必要なときだけ有効にしてください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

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

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `username` / `password` | サーバの認証情報。 |
| `sni` | TLSのサーバ名。 |
| `quic` | trueでQUICを有効にします。既定はfalse。サーバが対応している必要があります。 |
| `health-check` | プロトコルのヘルスチェックを有効にします。 |
| `max-connections` / `min-streams` / `max-streams` | 接続の再利用の上限。max-streamsとほかの2つは同時に指定しないでください。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/trusttunnel/)。
