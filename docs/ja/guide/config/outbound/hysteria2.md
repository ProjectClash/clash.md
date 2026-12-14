---
title: Hysteria2
---

# Hysteria2

認証のパスワードと難読化のパスワードは別のものです。通常の構成では、QUICの受信
ウィンドウを手で調整する必要はありません。まず接続先、認証、UDPの接続性を確かめて
ください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

```yaml
proxies:
  - name: Node
    type: hysteria2
    server: proxy.example.com
    port: 443
    password: YOUR_PASSWORD
    sni: proxy.example.com
```

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `password` | サーバの認証のパスワード。 |
| `ports` / `hop-interval` | サーバが開いているポートの範囲でだけホッピングを有効にします。たとえばports: "443,8443"で、間隔は秒です。 |
| `up` / `down` | 必要に応じて帯域による速度制御を設定します。"20 Mbps"のように書き、実態に近い帯域を使います。 |
| `obfs` / `obfs-password` | サーバで有効になっている場合だけ、salamanderかgeckoとそのパスワードを設定します。 |
| `sni` / `alpn` | TLSの名前とアプリケーションのプロトコル交渉をサービスに合わせます。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/hysteria2/)。
