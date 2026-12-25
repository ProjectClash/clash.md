---
title: TUIC
---

# TUIC {#tuic}

例ではTUIC v5を使っています。v4では、uuidとpasswordを削除し、`token: YOUR_TOKEN`を使います。両方の認証方式を同時に残さないでください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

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

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `uuid` / `password` | TUIC v5の認証情報です。tokenと同時に設定しないでください。 |
| `token` | TUIC v4の認証に使います。uuidとpasswordは削除します。 |
| `udp-relay-mode` | nativeまたはquicです。サービスとネットワークに合わせて選びます。 |
| `congestion-controller` | cubic、new_reno、bbr、bbr_meta_v1のいずれかです。省略するとnew_renoになります。 |
| `heartbeat-interval` / `request-timeout` | ハートビートの間隔とリクエストのタイムアウト（ミリ秒）です。 |
| `reduce-rtt` / `disable-sni` | reduce-rttは早期のハンドシェイクを制御します。disable-sniは通常のTLSの検証も無効にするため、ふだんはfalseのままにします。 |
| `ip` | 実際に接続するIPアドレスです。TLS名には引き続き`server`を使います。 |
| `udp-over-stream` | UDPをストリームで運びます。mihomoのサーバによる拡張で、公式のTUICサーバは対応していません。サーバで有効な場合だけオンにします。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/tuic/)
