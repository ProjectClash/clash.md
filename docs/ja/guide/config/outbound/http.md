---
title: HTTP / HTTPS
---

# HTTP / HTTPS

HTTPのCONNECTプロキシを使います。この例はHTTPSを有効にしています。平文のHTTPサービスでは
TLSの設定を外してください。この種類が扱うのはTCPで、`udp: true`を追加してもUDPには
対応しません。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

```yaml
proxies:
  - name: Node
    type: http
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    tls: true
    sni: proxy.example.com
```

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `username` / `password` | サーバの認証情報を入れます。認証のないサーバでは省略します。 |
| `tls` | HTTPSプロキシならtrue。平文のHTTPでは省略するかfalseにし、サーバのポートを合わせます。 |
| `sni` | TLSのサーバ名。通常は証明書のホスト名です。 |
| `headers` | 独自のHTTPリクエストヘッダーを対応表で指定します。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/http/)。
