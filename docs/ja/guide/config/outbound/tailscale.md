---
title: Tailscale
---

# Tailscale {#tailscale}

このアウトバウンドでは、Clashが1台のデバイスとしてTailnetに参加します。そのため、通常のserverとportのフィールドは使いません。デバイスの承認と経路の許可は、制御サービス側でも必要です。

## 全体の例 {#example}

これだけで動く最小限の構成です。Tailscaleノードが1つ、グループが1つ、Tailnetの名前とアドレスをそこへ送るルールが2つあります。`auth-key`を置き換えてください。`ts`と`TAILNET`は、参照を合わせれば名前を変えられます。

```yaml
proxies:
  - name: ts
    type: tailscale
    hostname: my-iphone
    auth-key: YOUR_TAILSCALE_AUTH_KEY # 省略するとWebでサインイン（下記参照）
    udp: true
    # control-url: https://your-control-server # 自前の制御サーバを使う場合

proxy-groups:
  - name: TAILNET
    type: select
    proxies: [ts]

rules:
  - DOMAIN-SUFFIX,ts.net,TAILNET
  - IP-CIDR,100.64.0.0/10,TAILNET,no-resolve
  - MATCH,DIRECT
```

- ルールは2つとも残してください。`IP-CIDR`だけだと、MagicDNS名のようにドメイン名で届く接続は、このノードを通りません。
- `MATCH,DIRECT`は、この例で残りを受けるためのルールです。既存の構成に加えるときは、最初の2つのルールを元のルールより前に置きます。

## Tailnetに参加する {#join}

- `auth-key`は、Tailscaleの管理画面の**Settings › Keys**で生成します。
- Tailnetでデバイスの承認を有効にしている場合は、先に管理画面でこのデバイスを承認しないと、通信を運べません。
- 構成を読み込んだだけでは、ノードはオンラインになりません。最初の接続がこのノードに届いたとき、またはこのノードで初めて名前を解決するときに、ClashがTailnetに参加します。参加には10秒ほどかかり、その間、最初の1〜2回のリクエストはタイムアウトすることがあります。もう一度試してください。
- 設定が済んだら、このノード経由でTailnet内の100.xのアドレスを一度開いてから、管理画面でデバイスを探します。

### auth-keyなしで、Webからサインインする {#login-link}

キーを用意するのが面倒なら、`auth-key`を省略し、ブラウザで一度サインインします。iPhone、iPad、Macでは、バージョン1.0.22から次の手順で行えます。

1. Clashを接続し、**プロキシ**を開いて、このTailscaleノードのレイテンシをテストします。
2. そのままページを開いて少し待ちます。30秒ほどかかることもあります。ノードの横に**サインイン**が出たら、それを選び、ブラウザでサインインします。
3. Clashに戻ります。**Tailscaleにサインインしました**と表示されれば完了です。サインインの状態は保存されるので、通常は何度もサインインする必要はありません。

::: tip サインインしたのに、レイテンシのテストが失敗する場合
`exit-node`を設定していないノードでは、これが正常です。つながるのはTailnetだけで、公開インターネットには出られません。レイテンシのテストにはインターネットが必要です。**サインイン**ボタンが消えていれば、サインインは済んでいます。Tailnet内のデバイスをそのまま開いてください。
:::

**「ノードを変更してからサインイン」と表示されたら**、まだサインインしていないこのノードを、通信が通っている可能性があります。**ノードを変更**を選び、使えるノードに切り替えてから、戻って**サインイン**を選びます。サインインできたら、元のノードに戻してください。

**「サインイン」が出てこないとき：**

- ノードがプロキシグループに入っている必要があります。ルールに名前を書いただけで、どのグループにも入っていないノードには、ボタンが出ません。
- 以前にサインインし、その期限が切れている場合は、Clashを停止して起動し直し、もう一度レイテンシをテストします。

#### Apple TV、およびバージョン1.0.21以前 {#apple-tv-and-version-1-0-21-or-earlier}

「サインイン」ボタンはなく、サインイン用のリンクはログに出ます。最初の接続がノードに届くと、次のような行が表示されます。

```text
[Tailscale](ts) To start this tsnet server, restart with TS_AUTHKEY set, or go to: https://login.tailscale.com/a/…
```

リンクをブラウザで開いてサインインします。10秒ほどでノードが自動でつながり、再起動は要りません。自前の制御サーバでは、リンクは`<control-url>/register/…`の形になります。この行を表示するには、構成の`log-level`が`info`でなければなりません。`warning`以上にすると表示されません。

サインインするまで、このノードを通る接続はタイムアウトします。

## デバイスの識別情報の保存先 {#state-dir}

Tailnetでのデバイスの識別情報は`state-dir`のフォルダに保存されるため、再起動しても同じデバイスのままです。既定は、構成ディレクトリにある`tailscale`フォルダです。変更する場合は相対パスで十分で、構成ディレクトリの中に置かれます。

`ephemeral`をオンにすると、デバイスは一時ノードとして参加し、オフラインになった後にTailscaleがTailnetから削除します。

## 使わないときは自動で切断する {#idle}

Tailnetにつなぐのは、たまにだけですか？バージョン1.0.23から、使い終わったノードを自動で切断できます。Clashを停止するまでつながったままにはなりません。ノードに`idle-session-timeout`を秒単位で加えます。

```yaml
proxies:
  - name: ts
    type: tailscale
    hostname: my-iphone
    auth-key: YOUR_TAILSCALE_AUTH_KEY
    udp: true
    idle-session-timeout: 300 # 5分間使わなければ切断
```

サインインの状態は残ります。次にTailnet内のデバイスを開くと、ノードが自動でつながり直します。デバイスもアドレスも同じままです。

- 最短は60秒で、それより小さい値は60として扱われます。数字だけを書いてください。`5m`と書くと、構成を読み込めません。
- 書かなければ、これまでどおりつながったままです。
- iPhone、iPad、Macでは、ノードエディタの「アイドル時の切断」でも設定できます。
- 切断後の最初のアクセスは少し遅くなります。UDPが通らないネットワークでは、3秒ほど余分にかかります。
- 切断している間、Tailnet内のほかのデバイスからこのデバイスには接続できません。

**次の場合は書かないでください：**

- ノードが`url-test`や`fallback`のように自動でテストするグループに入っている場合。テストのたびに使用中とみなされるため、いつまでも切断されないか、テストのたびにつなぎ直すことになります。
- 一時的なデバイスの場合。`ephemeral: true`では、この設定は効きません。一時的なデバイス用の`auth-key`では、切断している間にTailscaleがデバイスを削除することがあり、その場合はサインインし直す必要があります。

## Tailscaleで名前を解決する {#dns}

DNSサーバに`tailscale://node-name`、または短く`ts://node-name`と書くと、そのTailscaleノードを通じて名前を解決できます。ノード名は`proxies`の`name`です。ノード名を付けずに`tailscale://`だけを書くと、`missing Tailscale proxy name`というエラーになります。

### MagicDNS名でつなぐ {#magicdns}

MagicDNSの完全な名前`machine-name.<tailnet>.ts.net`を使ってください。短いマシン名だけでは解決できません。DNSモードごとの設定は次のとおりです。

- **fake-ip（推奨）**：上の`DOMAIN-SUFFIX,ts.net`ルールだけで十分です。`nameserver-policy`も`fake-ip-filter`の項目も要りません。ノード自身がTailnetのDNSで名前を解決します。
- **redir-host**：次の`nameserver-policy`も加えます。

  ```yaml
  dns:
    nameserver-policy:
      "+.ts.net": tailscale://ts
  ```

- **fake-ipの別の方法**：`fake-ip-filter`に`+.ts.net`を加え、上の`nameserver-policy`も書く方法でも使えます。

使えない書き方：fake-ipモードで`nameserver-policy`だけを書き、`fake-ip-filter`の項目も`ts.net`のドメインルールもない場合です。接続は残りを受けるルールまで落ち、直接つなごうとしてタイムアウトします。

## 出口ノードからインターネットに出る {#exit-node}

ノードに`exit-node`を加え、公開インターネットに出したい通信をルールでこのノードに送ります（たとえば`MATCH`の行き先を`TAILNET`にします）。その通信は、Tailnet内の出口デバイスから外に出ます。`exit-node`には、マシン名、Tailnetのアドレス（100.x）、MagicDNSの完全な名前のどれでも指定できます。

```yaml
proxies:
  - name: ts
    type: tailscale
    hostname: my-iphone
    auth-key: YOUR_TAILSCALE_AUTH_KEY
    udp: true
    exit-node: 100.64.0.10
```

- 出口にするデバイスは、Tailscaleで出口ノードとして公開し、管理画面で承認を受ける必要があります。そうでない場合も構成は読み込まれ、ログに警告`set exit node failed: … is not advertising an exit node`が出るだけです。Tailnetには通常どおりつながりますが、このノード経由のインターネット接続はタイムアウトします。
- 出口ノードが設定されるのは、ノードの起動時だけです。後からそのデバイスを出口ノードとして公開したり承認したりした場合は、構成を読み込み直すか、Clashを再起動してください。
- 出口ノード経由でつなぐ名前は、ClashのDNS設定ではなく、TailnetのDNSで解決されます。
- 出口ノードは、自分のローカルネットワークを転送しません。それにはサブネットの経路を使います。

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `hostname` | Tailnetに表示されるデバイス名です。 |
| `auth-key` | Tailnetに参加するための認証キーです。Tailscaleの管理画面の**Settings › Keys**で生成します。省略する場合は[Webでサインイン](#login-link)します。 |
| `control-url` | 独自の制御サーバを使う場合に設定します。通常のTailscaleでは省略します。 |
| `udp` | UDP通信もこのノードを通すかどうかです。 |
| `accept-routes` | Tailnetで広告されているサブネットの経路を受け入れます。 |
| `exit-node` | 出口ノードです。マシン名、Tailnetのアドレス、MagicDNSの完全な名前のいずれかで指定します。[上の説明](#exit-node)をご覧ください。 |
| `exit-node-allow-lan-access` | 出口ノードの使用中も、ローカルネットワークに直接つなげるようにするかどうかです。 |
| `state-dir` | デバイスの識別情報を保存するフォルダです。既定は、構成ディレクトリにある`tailscale`フォルダです。[上の説明](#state-dir)をご覧ください。 |
| `ephemeral` | 一時的なデバイスとして参加します。オフラインになった後、Tailscaleが削除します。 |
| `idle-session-timeout` | 使わない状態が何秒続いたら切断するかです。最短は60で、省略するとつながったままです。バージョン1.0.23から使えます。[上の説明](#idle)をご覧ください。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/tailscale/)
