---
title: VMess
---

# VMess

この例はWebSocketとTLSの上のVMessです。平文のTCPで運ぶなら`network: tcp`にして
`ws-opts`を外し、TLSはサーバが使う場合だけ残してください。ほかの形式は
[トランスポート](./transport)を見てください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

```yaml
proxies:
  - name: Node
    type: vmess
    server: proxy.example.com
    port: 443
    uuid: 00000000-0000-4000-8000-000000000001
    alterId: 0
    cipher: auto
    tls: true
    servername: proxy.example.com
    network: ws
    ws-opts:
      path: /proxy
      headers:
        Host: proxy.example.com
    udp: true
```

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `uuid` | 例のUUIDを、サーバが発行した値に置き換えます。 |
| `alterId` | 一般的なAEADの構成では0。古いサーバに合わせるときはその値にします。 |
| `cipher` | auto、none、zero、aes-128-gcm、chacha20-poly1305をサービスに合わせます。 |
| `network` / `ws-opts` | この例はWebSocketです。パスとHostをサーバに合わせます。 |
| `tls` / `servername` | TLSの有無とハンドシェイクの名前。VMessはservernameを使います。 |
| `packet-encoding` | サーバのUDPの符号化に合わせてpacketaddrかxudpを使います。 |
| `global-padding` / `authenticated-length` | サーバが有効にしているときはtrueにします。サーバと一致している必要があり、不要なら省略します。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/vmess/)。
