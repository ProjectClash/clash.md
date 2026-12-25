---
title: ShadowsocksR
---

# ShadowsocksR {#shadowsocksr}

SSRの暗号化、プロトコル、難読化は別々の設定です。サーバから渡された値をそのまま使ってください。protocolとobfsを入れ替えたり、`type: ss`を使ったりしないでください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: ssr
    server: proxy.example.com
    port: 443
    cipher: chacha20-ietf
    password: YOUR_PASSWORD
    protocol: auth_sha1_v4
    obfs: tls1.2_ticket_auth
    udp: true
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `cipher` / `password` | サーバの暗号化方式とパスワードです。 |
| `protocol` / `protocol-param` | SSRのプロトコルとそのパラメータです。使わないprotocol-paramは省略します。 |
| `obfs` / `obfs-param` | 難読化の方式とパラメータです。サーバに合わせます。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/ssr/)。
