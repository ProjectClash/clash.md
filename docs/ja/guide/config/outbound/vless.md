---
title: VLESS
---

# VLESS {#vless}

この例では、TLS上の通常のVLESSを使います。REALITYの公開鍵は証明書のフィンガープリントではありません。全体の組み合わせは[TLSとREALITY](./tls)を参照してください。同時に使えないTLSのラッパーを組み合わせないでください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: vless
    server: proxy.example.com
    port: 443
    uuid: 00000000-0000-4000-8000-000000000001
    tls: true
    servername: proxy.example.com
    network: tcp
    udp: true
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `uuid` | サーバが発行したUUIDです。 |
| `flow` | サーバでVisionが有効な場合だけ、xtls-rprx-visionを設定します。 |
| `tls` / `servername` | TLSのオン/オフとTLS名です。VLESSではservernameを使います。 |
| `reality-opts` | REALITYには、サーバのpublic-keyとshort-id、それに合うservernameが必要です。 |
| `network` | tcp、ws、http、h2、grpc、xhttpのいずれかとそのオプションを、サーバに合わせます。 |
| `packet-encoding` / `encryption` | サーバから渡された、UDPの符号化とVLESS Encryptionの設定を使います。使わない場合は省略します。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/vless/)。
