---
title: Hysteria
---

# Hysteria {#hysteria}

これはHysteria v1です。Hysteria2とは認証と難読化のフィールドが違うため、構成を混ぜないでください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: hysteria
    server: proxy.example.com
    port: 443
    auth-str: YOUR_PASSWORD
    protocol: udp
    up: 20 Mbps
    down: 100 Mbps
    sni: proxy.example.com
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `auth-str` | サーバから渡された、テキスト形式の認証情報です。 |
| `protocol` | この例ではudpを使います。faketcpは、Appleの3つのプラットフォームのどれでも使えません。 |
| `up` / `down` | 上りと下りの帯域幅です。単位のMbpsを明記し、実際に近い値を指定します。 |
| `obfs` | サーバで有効な場合だけ、難読化の文字列を設定します。 |
| `ports` | ポートホッピングに使うポートのリストです。任意です。Hysteria v1ではportも必要です。 |
| `hop-interval` | `ports`を使うとき、別のポートに切り替える間隔（秒）です。既定は10です。 |
| `fast-open` | サーバの確認を待たずに送信を始め、待ち時間を減らします。既定はオフです。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/hysteria/)。
