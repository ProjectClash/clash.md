---
title: Shadowsocks
---

# Shadowsocks

まず暗号方式とパスワードを確かめ、そのうえでサーバが要求するプラグインを追加します。
単純なobfsなら`plugin: obfs`とし、`plugin-opts`に`mode: http`か`tls`、そして`host`を
書きます。プラグインの設定は、ノード全体のTLSとは別のものです。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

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

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `cipher` | サーバの暗号方式に合わせます。aes-128-gcm、aes-256-gcm、chacha20-ietf-poly1305など。 |
| `password` | サーバのパスワード。SS2022では任意のパスワードではなく、渡されたBase64の鍵が必要です。 |
| `plugin` / `plugin-opts` | サーバがプラグインを使うときだけ、プラグインとそのオプションを設定します。 |
| `udp-over-tcp` / `udp-over-tcp-version` | サーバ側がUDP-over-TCPに対応し、バージョンが合うときだけ使います。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/ss/)。
