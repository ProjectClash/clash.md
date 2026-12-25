---
title: HTTP / HTTPS
---

# HTTP / HTTPS {#http-https}

HTTP CONNECTプロキシを使います。例ではHTTPSを有効にしています。通常のHTTPサービスでは、TLSの設定を削除してください。このタイプが運ぶのはTCPです。`udp: true`を加えてもUDPには対応しません。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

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

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `username` / `password` | サーバの認証情報を指定します。認証のないサーバでは省略します。 |
| `tls` | HTTPSプロキシではtrueにします。通常のHTTPでは省略するかfalseにし、ポートもサーバに合わせます。 |
| `sni` | TLSのサーバ名です。通常は証明書のホスト名を指定します。 |
| `headers` | カスタムのHTTPリクエストヘッダーをマップ形式で指定します。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/http/)。
