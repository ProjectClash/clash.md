---
title: GOST Relay
---

# GOST Relay

GOST Relayのサーバには`type: gost-relay`を使います。削除されたrelayのプロキシグループとは
別の機能です。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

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

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `username` / `password` | サーバの認証情報。不要なら省略します。 |
| `tls` / `sni` | TLS Relayのサービスでは、tlsと一致するsniを有効にします。 |
| `mux` | サーバが対応する多重化の方式を使うときだけ有効にします。 |
| `forward` | 固定転送のモード。サーバの設定に合わせます。 |
| `udp` | サーバが対応している場合にUDPの転送を許可します。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)
