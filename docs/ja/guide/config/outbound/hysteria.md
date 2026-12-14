---
title: Hysteria
---

# Hysteria

これはHysteriaのv1です。Hysteria2は認証と難読化の項目が異なるため、両者の設定を混ぜないで
ください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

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

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `auth-str` | サーバが指定するテキストの認証値。 |
| `protocol` | この例はudpです。faketcpはAppleの3つのプラットフォームのどれでも未対応です。 |
| `up` / `down` | アップロードとダウンロードの帯域。Mbpsを明示し、実態に近い値を入れます。 |
| `obfs` | サーバで有効になっている場合だけ、難読化の文字列を設定します。 |
| `ports` | 任意のポートホッピングの一覧。Hysteria v1でもportは必要です。 |
| `hop-interval` | `ports`と併用し、別のポートへ移る間隔を秒で指定。既定は10。 |
| `fast-open` | サーバの確認を待たずに送り始めて待ち時間を減らします。既定はオフ。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/hysteria/)。
