---
title: GOST Relay
---

# GOST Relay {#gost-relay}

GOST Relayサーバには`type: gost-relay`を使います。廃止されたrelayプロキシグループとは別の機能です。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: gost-relay
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    udp: true
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `username` / `password` | サーバの認証情報です。不要な場合は省略します。 |
| `tls` / `sni` | TLSを使うRelayサービスでは、tlsを有効にし、対応するsniを指定します。 |
| `mux` | サーバが対応する多重化モードを使える場合だけ有効にします。 |
| `forward` | 固定転送モードです。サーバの設定に合わせます。 |
| `udp` | サーバが対応している場合に、UDPの転送を許可します。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)
