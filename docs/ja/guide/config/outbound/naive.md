---
title: NaiveProxy
description: naive+httpsリンク、サブスクリプション、sing-boxの構成、手動入力でNaiveProxyのノードをClashに追加する方法と、対応していないオプションを説明します。
---

# NaiveProxy {#naiveproxy}

Chromeのネットワークスタックで接続するHTTPSプロキシです。アドレス、ユーザー名、パスワードを入力すれば使えます。

バージョン1.0.22から使えます。iPhoneとiPadは1.0.22 (269)、Macは1.0.22 (222)、Apple TVは1.0.22 (90)からです。

## 追加する方法 {#add}

### リンクから追加する {#link}

**プロキシ**を開き、右上の+をタップしてリンクを貼り付けます。Macでは+をクリックし、**共有リンクから追加…**を選びます。次のリンクを使えます。

```text
naive+https://[user]:[pass]@proxy.example.com:443#Name
naive+quic://[user]:[pass]@proxy.example.com:443#Name
```

- `naive+quic://`のリンクでは、**QUICを使う**が自動でオンになります。`naive://`は`naive+https://`として読み込まれます。
- +をタップしてもリンクを貼り付ける場所がないときは、このプロファイルが「オリジナルの構成」で動いています。**プロファイル**ページの**ノードライブラリ**にリンクを貼り付けてから、**プロキシ**に戻って+をタップし、**ノードライブラリから選択…**を選びます。Macでは、もう一度+ › **共有リンクから追加…**をクリックすると表示されます。
- ポートがない場合は443を使います。
- ユーザー名やパスワードに`@`、`:`、`/`が含まれる場合は、`%40`、`%3A`、`%2F`と書きます。

### サブスクリプションから追加する {#subscription}

サブスクリプションにNaiveProxyのノードが入っていれば、いつもどおり追加するだけです。[プロキシプロバイダ](/ja/guide/config/proxy-providers)としても使えます。中のNaiveProxyリンクが1つ間違っていても、スキップされるのはそのリンクだけで、ほかのノードは使えます。

### sing-boxの構成から追加する {#sing-box}

構成全体を**プロファイルを追加（＋） › カスタムノードを使う › ファイル › YAMLのテキストを貼り付け**に貼り付けると、プロファイルが作られます（Macでは2番目が**ソースを追加**です）。QUIC、UDP over TCP、リクエストヘッダー、CA証明書、ECHも引き継がれます。iPhoneとiPadで先にノードの一覧が表示された場合は、いちばん下までスクロールして**ノードを作成**をタップし、**ファイル**を選びます。

- `dns`や`route`などのセクションは残したままでかまいません。コメント（`//`や`#`）がある場合は、先に削除してください。コメントが残っていると読み込めません。
- Apple TVでURLから追加するときは、**ルール**を「デフォルトのルール」か「おまかせルール」にします。「プロファイル本来のルール」では、プロファイルにノードが入りません。

NaiveProxyの部分しかない場合は、次の形に入れてから貼り付けます。

```json
{
  "outbounds": [
    {
      "type": "naive",
      "tag": "Node",
      "server": "proxy.example.com",
      "server_port": 443,
      "username": "YOUR_USERNAME",
      "password": "YOUR_PASSWORD",
      "tls": { "enabled": true, "server_name": "proxy.example.com" }
    }
  ]
}
```

### 手動で追加する {#manual}

1. **プロキシ**を開き、右上の+をタップして**新しいノード**を選びます。Macでは+をクリックし、**新しいノード…**を選びます。
2. **プロキシの種類**を**NaiveProxy**にします。
3. 名前、サーバのアドレス、ユーザー名、パスワードを入力します。ポートには443が入っています。違う場合は変更してください。
4. **保存**をタップします。

## オンにするオプション {#options}

- **QUICを使う**：サーバがHTTP/3に対応している場合だけオンにします。わからなければオフのままにしてください。
- **UDP over TCP**：サーバがsing-boxかmihomoで動いている場合だけ使えます。オフの間、ゲームや通話などのUDP通信はこのノードを通りません。Webページへの影響は[UDPフォールバック](/ja/guide/udp-fallback)をご覧ください。
- **SNI**（**TLS**の中）：サーバのアドレスがIPアドレスの場合は、証明書に書かれたドメイン名をここに入力します。
- **CA証明書**（**TLS**の中）：サーバの証明書を自前のCAで発行した場合だけ必要です。BEGINとENDの行も含めて、全体を貼り付けます。

## 対応していないオプション {#unsupported}

| オプション | 設定した場合 |
| --- | --- |
| 証明書の検証をスキップ、`skip-cert-verify` | 効果はありません。証明書は引き続き検証されます。自前のCAには`ca`を使ってください |
| 証明書のフィンガープリント、`fingerprint` | ノードに接続できません。削除してください |
| クライアント証明書、`certificate`と`private-key` | ノードに接続できません。両方とも削除してください |
| REALITY、`reality-opts` | ノードに接続できません。削除してください |
| 暗号化なしのHTTP、`protocol: http` | ノードに接続できません。`https`か`quic`にしてください |
| `insecure-concurrency`、`idle-timeout`、`tunnel-timeout` | 効果はありません。ノードにはそのまま接続できます |

`tls`、`alpn`、`client-fingerprint`、`smux`は書く必要がありません。

## 接続できないとき {#troubleshooting}

- **証明書の有効期間が長すぎる**：90日以内のものに替えてください。上限は現在200日で、2027年3月15日以降に発行された証明書では100日です。自前のCAで発行した証明書も同じです。
- **TLSの設定を確認するよう表示される**：証明書の名前がSNIと一致しているか、有効期限が切れていないかを確認します。QUICがオンなら、オフにしてもう一度テストすると、より具体的なメッセージが出ます。
- **サーバからNaiveProxyの応答がない**：アドレス、ユーザー名、パスワードを確認します。サーバ側でNaiveProxyが正しく設定されていない可能性もあります。
- **パスワードが拒否される**：ユーザー名が空欄になっていないか確認します。ユーザー名がないと、パスワードは使われません。
- **別のポートを試す**：Chromeのネットワークスタックは、25、6000、10080などのポートへの接続を拒否します。サーバを別のポートに移してください。

## ノードの例 {#node-example}

このノードを構成の`proxies`リストに加えます。例のアドレスと認証情報は実際の値に置き換えてください。`Node`の名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

書き方はmihomo 1.19.36と同じなので、mihomo向けの説明どおりに書いたNaiveProxyのノードをそのまま使えます。iPhoneとiPadは1.0.22 (272)、Macは1.0.22 (225)、Apple TVは1.0.22 (92)以降が必要です。

```yaml
proxies:
  - name: Node
    type: naive
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    # 必要な行だけ、先頭の#を外して使います
    #protocol: quic # naive+quic://のノードの場合
    #udp: true # UDP over TCPには、この3行をまとめて書きます
    #udp-over-tcp: true
    #udp-over-tcp-version: 2
    #extra-headers: "X-Name: value\r\nX-Other: value" # 追加のリクエストヘッダー
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `username` / `password` | サーバのユーザー名とパスワードです。両方とも設定します。 |
| `sni` | 証明書に書かれた名前です。省略すると`server`を使います。 |
| `protocol` | 既定の`https`ならHTTP/2、`quic`ならHTTP/3を使います。 |
| `congestion-controller` | QUICの輻輳制御です。`bbr`、`bbr2`、`cubic`、`reno`から選びます。省略すると自動で選ばれます。`protocol: quic`のときだけ有効です。Clashだけのフィールドで、ほかのmihomoクライアントでは無視されます。 |
| `udp` / `udp-over-tcp` | 両方をtrueにすると、UDPをこのノード経由で送ります。サーバがsing-boxかmihomoで動いている必要があります。 |
| `udp-over-tcp-version` | `1`か`2`です。省略すると、Clashは2、mihomoは1を使います。 |
| `extra-headers` | 追加のリクエストヘッダーです。1つずつ`Name: value`の形で書き、間を`\r\n`で区切ります。`Host`、`Padding`、`Proxy-Authorization`と、`-`で始まる名前は使えません。アプリでは**その他のフィールド**にあります。 |
| `ca` | 自前のCAの証明書です。ファイルのパスではなく、PEMのテキストを書きます。省略するとシステムの証明書を使います。 |
| `ech-opts` | サーバがECHに対応している場合に設定します。[TLS](./tls#ech-and-tls-wrappers)をご覧ください。 |

### 以前の書き方 {#older-spelling}

`quic: true`や`headers`のリストで書いたノードもそのまま使えるので、書き直す必要はありません。両方の書き方がある場合は、`protocol`と`extra-headers`が優先されます。

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls)
