---
title: VMess
---

# VMess {#vmess}

この例では、WebSocketとTLS上のVMessを使います。素のTCPトランスポートでは、`network: tcp`にして`ws-opts`を削除します。TLSは、サーバが使っている場合だけ残してください。ほかの形式は[トランスポート](./transport)を参照してください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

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

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `uuid` | 例のUUIDを、サーバが発行した値に置き換えます。 |
| `alterId` | 一般的なAEADの構成では0にします。古いサーバでは、必要に応じてサーバに合わせます。 |
| `cipher` | auto、none、zero、aes-128-gcm、chacha20-poly1305のうち、サービスに合うものを指定します。 |
| `network` / `ws-opts` | この例ではWebSocketを使います。pathとHostをサーバに合わせます。 |
| `tls` / `servername` | TLSの有効化とハンドシェイクの名前です。VMessではservernameを使います。 |
| `packet-encoding` | サーバのUDPの符号化に合わせる場合だけ、packetaddrまたはxudpを使います。 |
| `global-padding` / `authenticated-length` | サーバで有効な場合にtrueにします。サーバに合わせる必要があります。それ以外は省略します。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/vmess/)。
