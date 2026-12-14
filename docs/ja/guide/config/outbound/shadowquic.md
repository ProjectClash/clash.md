---
title: ShadowQUIC
---

# ShadowQUIC

ShadowQUICはJLSの認証を含むため、別にjls-optsを用意する必要はありません。まずウィンドウと
ストリーム数の既定値のまま、0-RTTを無効にして接続できるか確かめてください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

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

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `username` / `password` | ShadowQUICの認証情報。 |
| `quic-versions` | QUICのバージョンの一覧。v1かv2で、サーバに合わせます。 |
| `udp-over-stream` | UDPをストリームで運ぶかどうか。既定はfalse。 |
| `zero-rtt` | 早期データを有効にします。例では無効です。 |
| `keep-alive-interval` | キープアライブの間隔をミリ秒で指定。 |
| `congestion-controller` | cubic、new_reno、bbr、bbr_meta_v1。省略時はnew_reno。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/shadowquic/)。
