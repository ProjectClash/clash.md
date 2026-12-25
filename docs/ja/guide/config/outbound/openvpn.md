---
title: OpenVPN
---

# OpenVPN {#openvpn}

例のCAは仮の内容で、有効な証明書ではありません。必ず置き換えてください。パスワードやクライアント証明書が必要かどうかは、サーバの設定で決まります。有効な認証情報を指定してください。両方を併用することもでき、certとkeyは必ず対で指定します。対応しているのはdev: tunだけで、TAPは使えません。証明書と静的鍵のフィールドには、パスではなく中身を書きます。.ovpnファイル全体をproxiesに貼り付けるのではなく、必要な項目をYAMLに書き移してください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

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

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `proto` | udpまたはtcpです。.ovpnのトランスポートに合わせます。 |
| `ca` | .ovpnの`<ca>`ブロックにある証明書全体を、YAMLのブロック文字列としてコピーします。 |
| `username` / `password` | auth-user-pass認証に使う認証情報です。 |
| `cert` / `key` | サーバがクライアント証明書を求める場合に、`<cert>`と`<key>`の中身全体を指定します。 |
| `tls-auth` / `key-direction` | 必要な場合に、TLS認証用の静的鍵とその向きを指定します。 |
| `tls-crypt` / `tls-crypt-v2` | 元の設定に対応する制御チャネルの鍵を使います。モードを混在させないでください。 |
| `cipher` / `data-ciphers` | サービスから指定された、データの暗号とネゴシエーション用の暗号リストです。 |
| `auth` | 認証用のダイジェストです。既定は`SHA256`です。`tls-auth`の制御チャネルで使うHMACダイジェストもこれで決まるため、データにAEAD暗号を使う場合でも、サーバの`auth`に合わせます。 |
| `data-ciphers-fallback` | サーバとの間で共通の暗号が決まらなかったときに使う暗号です。.ovpnファイルにある同じ名前の設定をコピーします。 |
| `comp-lzo` | サーバが圧縮を使う場合に、.ovpnファイルから`"no"`、`"yes"`、`"adaptive"`のいずれかをコピーします。引用符で囲んで文字列にします。 |
| `ping` / `ping-restart` / `handshake-timeout` | ping、再起動、ハンドシェイクのタイムアウト（秒）です。 |
| `ip-stack` | このノードの中で使うネットワークスタックです。iOS／iPadOS版1.0.14、macOS版1.0.16、tvOS版1.0.17以降のClashでは、ネットワークスタックは1種類だけです。`mode`を`auto`、`gvisor`、`mips`のどれにしても通常どおり接続でき、そのスタックで動作します。この設定に効果がないことはアプリに表示されます。`congestion-controller`では、TCPの輻輳制御をcubic（既定）、reno、bbrから選びます。bbr3はbbrとして動作します。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/openvpn/)

`tls-auth`のダイジェストの動作は、[Clash Coreスナップショット7ea70d1](https://github.com/ProjectClash/Clash)と照合しました。
