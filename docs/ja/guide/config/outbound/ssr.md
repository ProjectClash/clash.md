---
title: ShadowsocksR
---

# ShadowsocksR

SSRの暗号化、プロトコル、難読化は別々の設定です。サーバの各値をそのまま保ってください。
protocolとobfsを入れ替えたり、`type: ss`を使ったりしないでください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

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

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `cipher` / `password` | サーバの暗号方式とパスワードです。 |
| `protocol` / `protocol-param` | SSRのプロトコルとそのパラメータ。使わないprotocol-paramは省略します。 |
| `obfs` / `obfs-param` | サーバに合った難読化の方式とパラメータです。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/ssr/)。
