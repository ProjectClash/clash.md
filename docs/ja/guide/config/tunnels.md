---
title: 通信トンネル
---

# 通信トンネル {#tunnels}

通信トンネルは、ローカルのポートに届いた接続を、決まった宛先へ転送します。次の例では、`127.0.0.1:9000`へのTCP接続を、`Proxy`経由で`service.example.com:443`に転送します。先にこのノードかグループを定義してください。

```yaml
tunnels:
  - network: [tcp]
    address: 127.0.0.1:9000
    target: service.example.com:443
    proxy: Proxy
```

| フィールド | 設定方法 |
| --- | --- |
| `network` | サービスに合わせて`[tcp]`、`[udp]`、`[tcp, udp]`のいずれか |
| `address` | ローカルの待ち受けアドレスとポート。`127.0.0.1`ならこのデバイスからだけアクセスできる |
| `target` | 宛先のドメインまたはIPと、ポート |
| `proxy` | ノードまたはグループの名前（省略可） |

デバイスの通信を引き受ける設定は[TUN](./inbound)をご覧ください。待ち受けポートには、まだ使われていないものを選びます。

## プラットフォーム別の動作と対応状況 {#platform-behavior-and-field-status}

待ち受けには、空いているポートとシステムの権限が必要です。ほかの機器に公開する前に、アクセスできる範囲を確認してください。このデバイスだけで使うなら、ループバックアドレスのままにします。

<ConfigFieldMatrix lang="ja" category="tunnels" />

参考：[mihomo](https://wiki.metacubex.one/config/tunnels/)
