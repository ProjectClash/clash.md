---
title: トンネル
---

# トンネル

トンネルは、ローカルのポートへの接続を固定の接続先へ転送します。この例では
`127.0.0.1:9000`へのTCP接続を、`Proxy`経由で`service.example.com:443`へ転送します。
そのノードかグループを先に定義してください。

```yaml
tunnels:
  - network: [tcp]
    address: 127.0.0.1:9000
    target: service.example.com:443
    proxy: Proxy
```

| 項目 | 設定の仕方 |
| --- | --- |
| `network` | サービスに合わせて`[tcp]`、`[udp]`、`[tcp, udp]` |
| `address` | 待ち受けるローカルのアドレスとポート。`127.0.0.1`ならこのデバイスからのアクセスに限られます |
| `target` | 転送先のドメインかIPとポート |
| `proxy` | 任意のノードかグループの名前 |

デバイスの通信の受け取りについては[TUN](./inbound)を見てください。待ち受けるポートは、
ほかで使われていないものを選んでください。

## プラットフォームごとの動きと項目の状態

待ち受けには使えるポートとシステムの許可が必要です。ほかのデバイスにリスナーを公開する
前に、アクセスの範囲を確かめてください。ローカルで使うならループバックのアドレスのままに
してください。

<ConfigFieldMatrix lang="ja" category="tunnels" />

参考：[mihomo](https://wiki.metacubex.one/config/tunnels/)。
