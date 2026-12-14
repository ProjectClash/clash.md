---
title: Tailscale
---

# Tailscale

このアウトバウンドは、Clashを1台のデバイスとしてTailnetに参加させます。そのため通常の
serverとportの項目は使いません。デバイスの承認とルートの許可は、コントロールのサービス側でも
必要です。

## 構成の全体 {#example}

これは動く最小の構成です。Tailscaleのノード1つ、グループ1つ、Tailnetの名前とアドレスを
そこへ送るルール2つからなります。`auth-key`は置き換えてください。`ts`と`TAILNET`は、
参照が合っていれば名前を変えても構いません。

```yaml
proxies:
  - name: ts
    type: tailscale
    hostname: my-iphone
    auth-key: YOUR_TAILSCALE_AUTH_KEY # omit to join with a login link, see below
    udp: true
    # control-url: https://your-control-server # for a self-hosted control server

proxy-groups:
  - name: TAILNET
    type: select
    proxies: [ts]

rules:
  - DOMAIN-SUFFIX,ts.net,TAILNET
  - IP-CIDR,100.64.0.0/10,TAILNET,no-resolve
  - MATCH,DIRECT
```

- ルールは2つとも残してください。`IP-CIDR`だけだと、MagicDNSの名前のようにドメイン名で
  届いた接続はこのノードに届きません。
- `MATCH,DIRECT`はこの例の受け皿にすぎません。既存の構成に統合するときは、最初の2つの
  ルールを自分のルールより前に置いてください。

## Tailnetに参加する {#join}

- `auth-key`は、Tailscaleの管理コンソールの**設定 › 鍵**で作ります。
- Tailnetでデバイスの承認が有効な場合は、通信を運べるようになる前に管理コンソールで
  このデバイスを承認してください。
- ノードは構成を読み込んだだけではオンラインになりません。最初の接続がこのノードに
  届いたとき、またはこのノード経由で初めて名前を解決したときに、ClashがTailnetに
  参加します。参加には10秒ほどかかり、そのあいだ最初の1〜2回のリクエストがタイムアウト
  することがあります。その場合はもう一度試してください。
- 設定したら、Tailnetの100.xのアドレスをこのノード経由で一度開き、管理コンソールにその
  デバイスが出ているか確かめてください。

### auth-keyを使わない場合 {#login-link}

`auth-key`なしでも参加できます。最初の接続がノードに届いたとき、ログにログイン用の
リンクが出ます。

```text
[Tailscale](ts) To start this tsnet server, restart with TS_AUTHKEY set, or go to: https://login.tailscale.com/a/…
```

自前のコントロールサーバでは、リンクは`<control-url>/register/…`になります。ブラウザで
開いてサインインすると、10秒ほどでノードが自分から接続します。再起動は要りません。
サインインするまでは、このノード経由の接続はタイムアウトします。サインインしたあとは
その身元が`state-dir`に保たれ、もう一度サインインを求められることはありません。

リンクをログに出すには、構成の`log-level`が`info`である必要があります。`warning`以上では
表示されません。

## デバイスの身元を保存する場所 {#state-dir}

デバイスのTailnetの身元は`state-dir`のフォルダに保たれるので、再起動しても同じデバイスの
ままです。既定では構成ディレクトリの中の`tailscale`フォルダです。自分で指定する場合は
相対パスで足り、構成ディレクトリの中に置かれます。

`ephemeral`をオンにすると、デバイスは一時的なノードとして参加し、オフラインになってから
TailscaleがTailnetから削除します。

## Tailscale経由で名前を解決する {#dns}

DNSサーバは`tailscale://node-name`、短く書くなら`ts://node-name`と書いて、そのTailscale
ノード経由で解決できます。ノード名は`proxies`の`name`です。ノード名のない`tailscale://`は
`missing Tailscale proxy name`で失敗します。

### MagicDNSの名前を引く {#magicdns}

MagicDNSの完全な名前`machine-name.<tailnet>.ts.net`を使ってください。短いマシン名だけでは
解決しません。DNSのモードごとに次のようにします。

- **fake-ip（推奨）**：上の`DOMAIN-SUFFIX,ts.net`のルールだけで十分です。
  `nameserver-policy`も`fake-ip-filter`の項目も要りません。ノードがTailnet自身のDNSで
  その名前を解決します。
- **redir-host**：さらに次の`nameserver-policy`を追加します。

  ```yaml
  dns:
    nameserver-policy:
      "+.ts.net": tailscale://ts
  ```

- **fake-ipの別案**：`fake-ip-filter`に`+.ts.net`を追加し、上の
  `nameserver-policy`も併せて書いても動きます。

うまくいかない形：fake-ipモードで`nameserver-policy`だけを書き、`fake-ip-filter`の項目も
`ts.net`のドメインのルールもない場合。接続は受け皿のルールまで落ちて直接接続になり、
タイムアウトします。

## 出口ノード経由でインターネットに出る {#exit-node}

ノードに`exit-node`を追加し、公衆インターネットに出したい通信をルールでそこへ送ります
（たとえば`MATCH`を`TAILNET`に向けます）。その通信はTailnetの出口のデバイスから出ます。
`exit-node`にはマシン名、Tailnetのアドレス（100.x）、完全なMagicDNSの名前のいずれかを
書きます。

```yaml
proxies:
  - name: ts
    type: tailscale
    hostname: my-iphone
    auth-key: YOUR_TAILSCALE_AUTH_KEY
    udp: true
    exit-node: 100.64.0.10
```

- そのデバイスはTailscaleで自分を出口ノードとして提供し、管理コンソールで承認されて
  いる必要があります。そうでない場合も構成は読み込まれ、ログに
  `set exit node failed: … is not advertising an exit node`の警告が出るだけです。Tailnet
  へのアクセスは通常どおり動き、そこ経由のインターネットへのアクセスがタイムアウトします。
- 出口ノードが設定されるのは、ノードが起動したときだけです。あとからそのデバイスが出口
  ノードを提供したり承認されたりした場合は、構成を読み込み直すかClashを再起動して
  ください。
- 出口ノード経由で届く名前は、ClashのDNSの設定ではなくTailnetのDNSで解決されます。
- 出口ノードは自分のローカルネットワークをこちらへ転送しません。それはサブネットの
  ルートの役割です。

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `hostname` | Tailnetに表示されるデバイス名。 |
| `auth-key` | Tailnetに参加するための認証鍵。Tailscaleの管理コンソールの**設定 › 鍵**で作ります。省略すると[ログイン用のリンク](#login-link)で参加します。 |
| `control-url` | 独自のコントロールサーバで設定します。通常のTailscaleでは省略します。 |
| `udp` | UDPの通信もこのノードを通すかどうか。 |
| `accept-routes` | Tailnetで広告されているサブネットのルートを受け入れます。 |
| `exit-node` | 出口ノード。マシン名、Tailnetのアドレス、完全なMagicDNSの名前で指定します。[上](#exit-node)を参照。 |
| `exit-node-allow-lan-access` | 出口ノードを使っているあいだもローカルネットワークに直接届くようにするかどうか。 |
| `state-dir` | デバイスの身元を保つフォルダ。既定は構成ディレクトリの`tailscale`フォルダ。[上](#state-dir)を参照。 |
| `ephemeral` | 一時的なデバイスとして参加し、オフラインになるとTailscaleが削除します。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/tailscale/)。
