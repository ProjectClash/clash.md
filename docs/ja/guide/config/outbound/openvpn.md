---
title: OpenVPN
---

# OpenVPN

CAのプレースホルダーは有効な証明書ではないため、置き換える必要があります。パスワードと
クライアント証明書が必要かどうかはサーバが決めます。有効な認証情報を用意してください。
両方の方式を併用でき、certとkeyは組で指定します。対応するのはdev: tunだけで、TAPには
対応していません。証明書と静的鍵の項目はパスではなく中身を取ります。.ovpnのファイルを
丸ごとproxiesに貼り付けず、必要な項目をYAMLに写してください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

```yaml
proxies:
  - name: Node
    type: openvpn
    server: proxy.example.com
    port: 1194
    proto: udp
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    ca: |
      -----BEGIN CERTIFICATE-----
      REPLACE_WITH_CA_CERTIFICATE_BODY
      -----END CERTIFICATE-----
```

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `proto` | udpかtcp。.ovpnのトランスポートに合わせます。 |
| `ca` | .ovpnの`<ca>`ブロックにある証明書を丸ごとYAMLのブロック文字列に写します。 |
| `username` / `password` | auth-user-passによる認証の情報。 |
| `cert` / `key` | サーバがクライアント証明書を要求する場合、`<cert>`と`<key>`の中身を丸ごと入れます。 |
| `tls-auth` / `key-direction` | 必要な場合の、静的なTLS認証の鍵と向き。 |
| `tls-crypt` / `tls-crypt-v2` | 元の構成にある対応する制御チャネルの鍵を使い、モードを混ぜないでください。 |
| `cipher` / `data-ciphers` | サービスにあるデータの暗号方式と、交渉する暗号方式の一覧。 |
| `auth` | 認証のダイジェスト。既定は`SHA256`。`tls-auth`の制御チャネルのHMACのダイジェストもこれで決まるため、AEADのデータ暗号方式を使う場合でもサーバの`auth`に合わせてください。 |
| `data-ciphers-fallback` | サーバと共通の暗号方式が決まらないときに使う暗号方式。.ovpnの同じ名前の設定を写します。 |
| `comp-lzo` | サーバが圧縮を使う場合、.ovpnの`"no"`、`"yes"`、`"adaptive"`を、テキストとして引用符付きで写します。 |
| `ping` / `ping-restart` / `handshake-timeout` | ping、再起動、ハンドシェイクのタイムアウトを秒で指定。 |
| `ip-stack` | このノードの中のネットワークスタック。iOS、iPadOS版1.0.14、macOS版1.0.16、tvOS版1.0.17以降はネットワークスタックが1つで、`mode`に`auto`、`gvisor`、`mips`のどれを書いてもこれまでどおり接続してそのスタックで動き、設定が効果を持たないことをアプリが知らせます。`congestion-controller`はTCPの輻輳制御で、cubic（既定）、reno、bbrから選び、bbr3はbbrとして動きます。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/openvpn/)。

`tls-auth`のダイジェストの扱いは[Clash Coreのスナップショット7ea70d1](https://github.com/ProjectClash/Clash)
と突き合わせて確認しました。
