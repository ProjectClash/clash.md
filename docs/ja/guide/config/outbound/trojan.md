---
title: Trojan
---

# Trojan

TrojanはそもそもTLSを使うため、別に`tls: true`を書く必要はありません。証明書のエラーが
出たら、SNI、デバイスの時刻、サーバの証明書を確かめてください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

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

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `password` | Trojanサーバのパスワード。 |
| `sni` | サーバの証明書に合うTLSのハンドシェイクの名前。 |
| `network` | 既定はTCP。サーバで設定されている場合はwsかgrpcを使います。 |
| `ws-opts` / `grpc-opts` | トランスポートのパス、Host、またはgrpc-service-name。 |
| `ss-opts` | Trojan-GoのShadowsocksの層を使うサーバでは、`enabled: true`と、提供される`method`と`password`を設定します。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/trojan/)。
