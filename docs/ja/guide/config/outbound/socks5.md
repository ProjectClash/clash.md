---
title: SOCKS5
---

# SOCKS5 {#socks5}

`socks`ではなく`type: socks5`と書きます。サーバに認証が不要な場合は、認証情報のフィールドを両方とも削除してください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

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

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `username` / `password` | サーバが認証を求める場合に、認証情報を指定します。 |
| `udp` | サーバがUDP ASSOCIATEに対応している場合だけ、UDPの転送を有効にします。 |
| `tls` | TLSで包んだSOCKS5の場合だけ有効にします。TLS名にはserverを使います。このタイプにsniフィールドはありません。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/socks/)。
