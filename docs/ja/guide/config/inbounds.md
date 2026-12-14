---
title: インバウンド
---

# インバウンド

デバイスの通信は[TUN / Network Extension](./inbound)で受け取ります。ソフトウェアがHTTPや
SOCKSで明示的に接続する必要がある場合は、ローカルのプロキシポートを追加します。

## ローカルのプロキシポート

```yaml
mixed-port: 7890
allow-lan: false
bind-address: 127.0.0.1
```

ソフトウェアのプロキシ設定には、ホスト`127.0.0.1`、ポート`7890`、種類はHTTPかSOCKS5を
入力します。このアドレスは同じデバイスを指すもので、遠くのプロキシサーバではありません。

| 項目 | 目的 |
| --- | --- |
| `port` | HTTPプロキシのポート |
| `socks-port` | SOCKSプロキシのポート |
| `mixed-port` | HTTPとSOCKSを1つのポートで受ける |
| `allow-lan` | LANからのアクセスを要求する。アプリ側でも共有を許可する必要があります |
| `bind-address` | 待ち受けるアドレス。ローカルだけなら`127.0.0.1` |
| `authentication` | 認証情報の一覧。`["user:YOUR_PASSWORD"]`のように書きます |
| `skip-auth-prefixes` | 入口の認証を飛ばせる送信元の範囲。必要なときだけ |
| `lan-allowed-ips` / `lan-disallowed-ips` | 許可・拒否する送信元のIP範囲 |

## 独自のリスナー

次の設定は、上の`7890`とぶつからないよう、別のポートでローカルの混合の入口をもう1つ
作ります。

```yaml
listeners:
  - name: Local-Proxy
    type: mixed
    listen: 127.0.0.1
    port: 7891
    users:
      - username: user
        password: YOUR_PASSWORD
```

`name`は入口を識別する名前、`type`はプロトコル、`listen`はローカルのアドレス、`port`は
待ち受けるポートです。`users`はこの入口の認証情報を設定します。通常のデバイスの通信の
受け取りにリスナーは必要ありません。独自のサービスでは、プロトコルの証明書、認証、
システムの待ち受けの要件も満たす必要があります。

## プラットフォームごとの動きと項目の状態

redir-port、tproxy-port、Linuxのiptablesの設定はAppleのプラットフォームでは動きません。
プロキシの認証とallow-lanは、DNSやコントローラを一様に守るものではありません。
[セキュリティ](./security)を見てください。

<ConfigFieldMatrix lang="ja" category="inbound" />

参考：[mihomo](https://wiki.metacubex.one/config/inbound/)。
