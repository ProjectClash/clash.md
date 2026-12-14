---
title: TUIC
---

# TUIC

この例はTUICのv5です。v4ではuuidとpasswordを削除し、`token: YOUR_TOKEN`を使います。
2つの認証方式を同時に残さないでください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

```yaml
proxies:
  - name: Node
    type: tuic
    server: proxy.example.com
    port: 443
    uuid: 00000000-0000-4000-8000-000000000001
    password: YOUR_PASSWORD
    sni: proxy.example.com
    alpn: [h3]
    udp-relay-mode: native
```

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `uuid` / `password` | TUIC v5の認証情報。tokenも同時に設定しないでください。 |
| `token` | TUIC v4の認証。uuidとpasswordを削除します。 |
| `udp-relay-mode` | サービスとネットワークに応じてnativeかquic。 |
| `congestion-controller` | cubic、new_reno、bbr、bbr_meta_v1。省略時はnew_reno。 |
| `heartbeat-interval` / `request-timeout` | ハートビートの間隔とリクエストのタイムアウトをミリ秒で指定。 |
| `reduce-rtt` / `disable-sni` | reduce-rttは早い段階のハンドシェイクを制御します。disable-sniは通常のTLSの検証も無効にするため、通常はfalseのままにしてください。 |
| `ip` | 実際に接続するIPアドレス。`server`はTLSの名前として引き続き使われます。 |
| `udp-over-stream` | UDPをストリームで運びます。mihomoのサーバ拡張で、公式のTUICサーバは対応していないため、サーバが有効にしているときだけオンにしてください。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/tuic/)。
