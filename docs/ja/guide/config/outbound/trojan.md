---
title: Trojan
---

# Trojan {#trojan}

Trojanは最初からTLSを使うため、`tls: true`を別に書く必要はありません。証明書のエラーが出たら、SNI、デバイスの時刻、サーバ証明書を確認してください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: trojan
    server: proxy.example.com
    port: 443
    password: YOUR_PASSWORD
    sni: proxy.example.com
    udp: true
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `password` | Trojanサーバのパスワードです。 |
| `sni` | TLSハンドシェイクの名前です。サーバ証明書に合わせます。 |
| `network` | 既定はTCPです。サーバで設定されている場合はwsまたはgrpcを使います。 |
| `ws-opts` / `grpc-opts` | トランスポートのpath、Host、またはgrpc-service-nameです。 |
| `ss-opts` | サーバがTrojan-GoのShadowsocks層を使う場合に、`enabled: true`と、サーバから渡された`method`と`password`を設定します。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/trojan/)。
