---
title: AnyTLS
---

# AnyTLS

サーバのパスワードとホスト名から始めてください。AnyTLSはREALITYとの組み合わせには
対応していません。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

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

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `password` / `sni` | サーバのパスワードとTLSの名前。 |
| `client-fingerprint` | 任意のTLSクライアントのフィンガープリント。たとえばchrome。 |
| `idle-session-check-interval` | アイドルセッションを確認する間隔を秒で指定。既定は30。 |
| `idle-session-timeout` | アイドルセッションの寿命を秒で指定。既定は30。 |
| `min-idle-session` | 保持するアイドルセッションの最小数。既定は0。 |
| `client-metadata` | サービスが要求するときだけクライアントのメタデータを設定します。 |
| `disable-reuse` | trueにすると、セッションを再利用せず接続ごとに別のセッションを使います。既定はfalse。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/anytls/)。
