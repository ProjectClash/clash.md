---
title: VLESS
---

# VLESS

この例はTLSの上のごく普通のVLESSです。REALITYの公開鍵は証明書のフィンガープリントとは
別のものです。組み合わせの全体は[TLSとREALITY](./tls)を見てください。同時に使えない
TLSの包みを組み合わせないでください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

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

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `uuid` | サーバが発行したUUID。 |
| `flow` | サーバがVisionを有効にしているときだけxtls-rprx-visionを設定します。 |
| `tls` / `servername` | TLSの有無と名前。VLESSはservernameを使います。 |
| `reality-opts` | REALITYにはサーバのpublic-key、short-id、一致するservernameが必要です。 |
| `network` | tcp、ws、http、h2、grpc、xhttpとそのオプションをサーバに合わせます。 |
| `packet-encoding` / `encryption` | サーバが指定するUDPの符号化とVLESS Encryptionの設定を使い、不要なら省略します。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/vless/)。
