---
title: Mieru
---

# Mieru

ほかのプロトコルの`network`ではなく、Mieruの項目である`transport`を使います。この例は
TCPのポートを1つ使います。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

```yaml
proxies:
  - name: Node
    type: mieru
    server: proxy.example.com
    port: 443
    transport: TCP
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    multiplexing: MULTIPLEXING_LOW
```

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `port` / `port-range` | ポート1つか、範囲のどちらかを選びます。port-range: "4000-4010"を使うときはportを外します。 |
| `transport` | TCPかUDP。サーバに合わせます。 |
| `username` / `password` | Mieruのユーザー名とパスワード。 |
| `multiplexing` | MULTIPLEXING_OFF、MULTIPLEXING_LOW、MULTIPLEXING_MIDDLE、MULTIPLEXING_HIGH。 |
| `handshake-mode` | HANDSHAKE_STANDARDかHANDSHAKE_NO_WAIT。後者はハンドシェイクの完了を待ちません。 |
| `traffic-pattern` | 必要な場合、提供されたBase64のtraffic-patternの設定を使います。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/mieru/)。
