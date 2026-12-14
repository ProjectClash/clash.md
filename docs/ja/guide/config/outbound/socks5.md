---
title: SOCKS5
---

# SOCKS5

`type: socks5`と書き、`socks`にはしないでください。サーバが認証を求めない場合は、
認証情報の項目を2つとも削除します。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

```yaml
proxies:
  - name: Node
    type: socks5
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    udp: true
```

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `username` / `password` | サーバが認証を求める場合に認証情報を入れます。 |
| `udp` | UDP ASSOCIATEに対応したサーバのときだけ、UDPの転送を有効にします。 |
| `tls` | TLSで包んだSOCKS5のときだけ有効にします。TLSの名前にはserverを使うため、この種類にsniの項目はありません。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/socks/)。
