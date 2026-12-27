---
title: インバウンド
---

# インバウンド {#inbound}

デバイスの通信は[TUN／Network Extension](./inbound)が引き受けます。ソフトウェアからHTTPやSOCKSで明示的に接続したいときは、ローカルのプロキシポートを追加します。

## ローカルのプロキシポート {#local-proxy-ports}

```yaml
mixed-port: 7890
allow-lan: false
bind-address: 127.0.0.1
```

ソフトウェアのプロキシ設定で、ホストに`127.0.0.1`、ポートに`7890`を入力し、HTTPかSOCKS5を選びます。このアドレスは同じデバイスを指すもので、リモートのプロキシサーバではありません。

| フィールド | 用途 |
| --- | --- |
| `port` | HTTPプロキシのポート |
| `socks-port` | SOCKSプロキシのポート |
| `mixed-port` | HTTPとSOCKSを1つのポートで受け付ける |
| `allow-lan` | `true`にすると、同じネットワークのほかのデバイスがこれらのポートを使える。`authentication`がなければパスワードも不要。[下の説明](#allow-lan)を参照 |
| `bind-address` | 待ち受けアドレス。このデバイスだけで使うなら`127.0.0.1` |
| `authentication` | 認証情報のリスト。例：`["user:YOUR_PASSWORD"]` |
| `skip-auth-prefixes` | 認証なしで使える接続元の範囲。必要な場合だけ設定 |
| `lan-allowed-ips` / `lan-disallowed-ips` | 許可または拒否する接続元IPの範囲 |

### 同じネットワークのほかのデバイスに開放する {#allow-lan}

構成に`allow-lan: true`があり、`authentication`がない場合、接続すると、同じネットワークのほかのデバイスがパスワードなしでこのデバイスのプロキシを使えます（`bind-address`が`127.0.0.1`の場合を除く）。先にアプリで許可する必要はありません。

- **オフにする**：`allow-lan: false`と書くか、この行を削除します。
- **パスワードを付ける**：`authentication`を追加します。例：`["user:YOUR_PASSWORD"]`。

アプリでも変更でき、次に接続したときに反映されます。

- **iPhone、iPad、Mac**：**その他 › LANプロキシ共有**の「プロファイルのポート」を開きます。「LAN接続を許可」はこの構成だけのスイッチで、ほかの構成は変わりません。変更するまでは、構成に書かれたとおりに動作します。ユーザー名とパスワードは「プロキシのアカウント」で追加します。
- **Apple TV**：**その他 › このネットワークで共有**を開きます。「ネットワーク上のデバイスにプロファイルのポートを使用させる」はすべての構成に適用されます。オフにすると、構成に`true`と書かれていても開放されません。オンのときは、各構成に書かれたとおりに動作します。

## カスタムリスナー {#custom-listeners}

次の例では、ローカルのmixedの入口をもう1つ作ります。上の`7890`と衝突しないよう、別のポートを使います。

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

`name`は入口の名前、`type`はプロトコル、`listen`はローカルアドレス、`port`は待ち受けポートです。`users`にはこの入口の認証情報を設定します。デバイスの通信を引き受けるだけなら、リスナーは不要です。独自のサービスを開く場合は、プロトコルごとの証明書と認証、システムの待ち受けの条件も満たす必要があります。

### Mieruのリスナー {#mieru}

バージョン1.0.23から、`type: mieru`のリスナーは、ユーザーヒントを送るクライアントだけを受け付けます。mieru 3.30.1以前とmihomo 1.19.23以前のクライアントはユーザーヒントを送らないため、接続できなくなります。クライアントを更新してください。

`user-hint-is-mandatory`は、オンでもオフでも同じになりました。削除してかまいません。Clashから接続するMieruノードには影響しません。

## プラットフォーム別の動作と対応状況 {#platform-behavior-and-field-status}

redir-port、tproxy-port、Linuxのiptablesの設定は、Appleプラットフォームでは動作しません。プロキシの認証とallow-lanは、DNSやコントローラまでまとめて保護するものではありません。[セキュリティ](./security)をご覧ください。

<ConfigFieldMatrix lang="ja" category="inbound" />

参考：[mihomo](https://wiki.metacubex.one/config/inbound/)
