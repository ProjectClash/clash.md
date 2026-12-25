---
title: AnyTLS
---

# AnyTLS {#anytls}

まずサーバのパスワードとホスト名を設定します。AnyTLSはREALITYとの組み合わせに対応していません。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: anytls
    server: proxy.example.com
    port: 443
    password: YOUR_PASSWORD
    sni: proxy.example.com
    udp: true
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `password` / `sni` | サーバのパスワードとTLS名です。 |
| `client-fingerprint` | TLSクライアントのフィンガープリントです（chromeなど）。任意です。 |
| `idle-session-check-interval` | アイドルのセッションを確認する間隔（秒）です。既定は30です。 |
| `idle-session-timeout` | アイドルのセッションを保持する時間（秒）です。既定は30です。 |
| `min-idle-session` | 残しておくアイドルのセッションの最小数です。既定は0です。 |
| `client-metadata` | サービス側で必要な場合だけ、クライアントのメタデータを設定します。 |
| `disable-reuse` | trueにすると、セッションを再利用せず、接続ごとに専用のセッションを使います。既定はfalseです。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/anytls/)。
