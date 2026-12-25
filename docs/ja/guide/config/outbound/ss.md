---
title: Shadowsocks
---

# Shadowsocks {#shadowsocks}

まずcipherとpasswordを確認し、サーバに必要なプラグインがあれば加えます。simple obfsでは`plugin: obfs`を使い、`plugin-opts`の下に`mode: http`または`tls`と`host`を書きます。プラグインの設定は、ノード共通のTLS設定とは別のものです。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: ss
    server: proxy.example.com
    port: 443
    cipher: chacha20-ietf-poly1305
    password: YOUR_PASSWORD
    udp: true
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `cipher` | aes-128-gcm、aes-256-gcm、chacha20-ietf-poly1305など、サーバの暗号化方式に合わせます。 |
| `password` | サーバのパスワードです。SS2022では任意のパスワードではなく、サーバから渡されたBase64形式の鍵が必要です。 |
| `plugin` / `plugin-opts` | サーバがプラグインを使っている場合だけ、プラグインとそのオプションを設定します。 |
| `udp-over-tcp` / `udp-over-tcp-version` | サーバ側がUDP over TCPに対応し、バージョンも合っている場合だけ使います。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/ss/)。
