---
title: SSH
---

# SSH

SSHのサーバはTCPの転送を許可している必要があります。この例はパスワード認証で、鍵認証に
するときはprivate-keyを設定します。host-keyはサーバの管理者から入手してください。空の
ままにすると、どのホスト鍵も受け入れます。SSHはUDPを転送しません。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

```yaml
proxies:
  - name: Node
    type: ssh
    server: proxy.example.com
    port: 22
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
```

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `username` / `password` | SSHのログインの認証情報。 |
| `private-key` | 鍵認証に使う秘密鍵の中身、または読めるパス。 |
| `private-key-passphrase` | 暗号化された秘密鍵のパスフレーズ。 |
| `host-key` | サーバの身元を確かめるためのホスト鍵の一覧。 |
| `host-key-algorithms` | 必要な場合、許可するホスト鍵のアルゴリズムの一覧。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/ssh/)。
