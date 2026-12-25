---
title: Mieru
---

# Mieru {#mieru}

ほかのプロトコルで使う`network`ではなく、Mieruのフィールド`transport`を使います。この例では、TCPのポートを1つだけ使います。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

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

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `port` / `port-range` | 単一のポートか、ポートの範囲を選びます。port-range: "4000-4010"のように範囲を使う場合は、portを削除します。 |
| `transport` | TCPまたはUDPです。サーバに合わせます。 |
| `username` / `password` | Mieruのユーザー名とパスワードです。 |
| `multiplexing` | MULTIPLEXING_OFF、MULTIPLEXING_LOW、MULTIPLEXING_MIDDLE、MULTIPLEXING_HIGHのいずれかです。 |
| `handshake-mode` | HANDSHAKE_STANDARDまたはHANDSHAKE_NO_WAITです。後者はハンドシェイクの完了を待ちません。 |
| `traffic-pattern` | 必要な場合に、サーバから渡されたBase64形式の通信パターンの設定を使います。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/mieru/)
