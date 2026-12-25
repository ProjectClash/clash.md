---
title: SSH
---

# SSH {#ssh}

SSHサーバでTCP転送が許可されている必要があります。例ではパスワード認証を使っています。鍵認証ではprivate-keyを設定してください。host-keyはサーバの管理者から入手します。空のままにすると、どのホスト鍵でも受け入れます。SSHはUDPを転送しません。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: ssh
    server: proxy.example.com
    port: 22
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `username` / `password` | SSHのログイン情報です。 |
| `private-key` | 鍵認証に使う秘密鍵の中身、または読み取れるパスです。 |
| `private-key-passphrase` | 暗号化された秘密鍵のパスフレーズです。 |
| `host-key` | サーバが本物かどうかを確認するための、ホスト鍵のリストです。 |
| `host-key-algorithms` | 必要な場合に指定する、許可するホスト鍵アルゴリズムのリストです。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/ssh/)。
