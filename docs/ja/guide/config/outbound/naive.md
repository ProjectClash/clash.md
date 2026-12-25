---
title: NaiveProxy
description: naive+httpsリンク、サブスクリプション、sing-boxの構成、手動入力でNaiveProxyのノードをClashに追加する方法と、対応していないオプションを説明します。
---

# NaiveProxy {#naiveproxy}

Chromeのネットワークスタックで接続するHTTPSプロキシです。アドレス、ユーザー名、パスワードを入力すれば使えます。

バージョン1.0.22から使えます。iPhoneとiPadは1.0.22 (269)、Macは1.0.22 (222)、Apple TVは1.0.22 (90)からです。

## 追加する方法 {#add}

### リンクから追加する {#link}

**プロキシ**を開き、右上の+をタップしてリンクを貼り付けます。Macでは+をクリックし、「**共有リンクから追加…**」を選びます。次のリンクを使えます。

```text
naive+https://user:pass@proxy.example.com:443#Name
naive+quic://user:pass@proxy.example.com:443#Name
```

- `naive+quic://`のリンクでは、**QUICを使う**が自動でオンになります。`naive://`は`naive+https://`として読み込まれます。
- ポートがない場合は443を使います。
- ユーザー名やパスワードに`@`、`:`、`/`が含まれる場合は、`%40`、`%3A`、`%2F`と書きます。

### サブスクリプションから追加する {#subscription}

サブスクリプションにNaiveProxyのノードが入っていれば、いつもどおり追加するだけです。[プロキシプロバイダ](/ja/guide/config/proxy-providers)としても使えます。中のNaiveProxyリンクが1つ間違っていても、スキップされるのはそのリンクだけで、ほかのノードは使えます。

### sing-boxの構成から追加する {#sing-box}

構成全体を**プロファイルを追加（+） › カスタムノードを使う › ファイル › YAMLのテキストを貼り付け**に貼り付けると、プロファイルが作られます（Macでは2番目が**ソースを追加**です）。QUIC、UDP over TCP、リクエストヘッダー、CA証明書、ECHも引き継がれます。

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

1. **プロキシ**を開き、右上の+をタップして**手動**を選び、**ノードを追加**をタップします。Macでは+をクリックし、「**新しいノード…**」を選びます。
2. **プロキシの種類**を**NaiveProxy**にします。
3. 名前、サーバのアドレス、ユーザー名、パスワードを入力します。ポートには443が入っています。違う場合は変更してください。
4. **保存**をタップします。

## オンにするオプション {#options}

- **QUICを使う**：サーバがHTTP/3に対応している場合だけオンにします。わからなければオフのままにしてください。
- **UDP over TCP**：サーバがsing-boxで動いている場合だけ使えます。オフの間、ゲームや通話などのUDP通信はこのノードを通りません。Webページへの影響は[UDPフォールバック](/ja/guide/udp-fallback)を参照してください。
- **SNI**（**TLS**の中）：サーバのアドレスがIPアドレスの場合は、証明書に書かれたドメイン名をここに入力します。
- **CA証明書**（**TLS**の中）：サーバの証明書を自前のCAで発行した場合だけ必要です。BEGINとENDの行も含めて、全体を貼り付けます。

## 対応していないオプション {#unsupported}

| オプション | 設定した場合 |
| --- | --- |
| 証明書の確認を省略、`skip-cert-verify` | 効果はありません。証明書は変わらず確認されます。自前のCAには`ca`を使ってください |
| 証明書のフィンガープリント、`fingerprint` | ノードに接続できません。削除してください |
| クライアント証明書、`certificate`と`private-key` | ノードに接続できません。両方とも削除してください |
| REALITY、`reality-opts` | ノードに接続できません。削除してください |

`tls`、`alpn`、`client-fingerprint`、`smux`は書く必要がありません。

## 接続できないとき {#troubleshooting}

- **証明書の有効期間が長すぎる**：90日以内のものに替えてください。上限は現在200日で、2027年3月15日以降に発行された証明書では100日です。自前のCAで発行した証明書も同じです。
- **TLSの設定を確認するよう表示される**：証明書の名前がSNIと一致しているか、有効期限が切れていないかを確認します。QUICがオンなら、オフにしてもう一度テストすると、より具体的なメッセージが出ます。
- **サーバからNaiveProxyの応答がない**：アドレス、ユーザー名、パスワードを確認します。サーバ側でNaiveProxyが正しく設定されていない可能性もあります。
- **パスワードが拒否される**：ユーザー名が空欄になっていないか確認します。ユーザー名がないと、パスワードは使われません。
- **別のポートを試す**：Chromeのネットワークスタックは、25、6000、10080などのポートへの接続を拒否します。サーバを別のポートに移してください。

## ノードの例 {#node-example}

このノードを構成の`proxies`リストに加えます。例のアドレスと認証情報は実際の値に置き換えてください。`Node`の名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

`naive+https://`と`naive+quic://`のノードの違いは、`quic`の行だけです。

```yaml
proxies:
  - name: Node
    type: naive
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    # quic: true # naive+quic://のノードでは先頭の#を外します。naive+https://ならそのままにします
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `username` / `password` | サーバのユーザー名とパスワードです。両方とも設定します。 |
| `sni` | 証明書に書かれた名前です。省略すると`server`を使います。 |
| `quic` | trueならHTTP/3、既定のfalseならHTTP/2を使います。 |
| `congestion-controller` | QUICの輻輳制御です。`bbr`、`bbr2`、`cubic`、`reno`から選びます。省略すると自動で選ばれます。`quic: true`のときだけ有効です。 |
| `udp-over-tcp` | trueにすると、UDPをこのノード経由で送ります。サーバがsing-boxで動いている必要があります。既定はfalseです。 |
| `headers` | 追加のリクエストヘッダーです。`Host`、`Padding`、`Proxy-Authorization`と、`-`で始まる名前は使えません。アプリでは**その他のフィールド**にあります。 |
| `ca` | 自前のCAの証明書です。ファイルのパスではなく、PEMのテキストを書きます。省略するとシステムの証明書を使います。 |
| `ech-opts` | サーバがECHに対応している場合に設定します。[TLS](./tls#ech-and-tls-wrappers)を参照してください。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls)
