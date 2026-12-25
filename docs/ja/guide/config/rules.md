---
title: ルーティングルール
---

# ルーティングルール {#routing-rules}

ルールは、種類、条件、アウトバウンドの3つで書きます。次の例を使う前に、`Proxy`という名前のノードかグループを定義してください。この例では、`example.com`とそのサブドメインはプロキシ経由、指定したLANの範囲は直接接続にします。それ以外のUDPポート443の通信は拒否し、残りは直接接続にします。

```yaml
rules:
  - DOMAIN-SUFFIX,example.com,Proxy
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - AND,((NETWORK,UDP),(DST-PORT,443)),REJECT
  - MATCH,DIRECT
```

## 順序とアウトバウンド {#ordering-and-outbounds}

ルールは上から順に照合されるため、ドメインのルールがUDP 443のルールより優先されます。具体的な条件を先に、`MATCH`を最後に置いてください。アウトバウンドには、ノード、グループ、`DIRECT`、`REJECT`を指定できます。残りの通信をプロキシ経由にするには、最後のルールを`MATCH,Proxy`に変えます。

## よく使う条件 {#common-conditions}

| 種類 | 条件の例 | 一致する対象 |
| --- | --- | --- |
| `DOMAIN` | `www.example.com` | 完全に一致するドメイン |
| `DOMAIN-SUFFIX` | `example.com` | ドメインとそのサブドメイン |
| `DOMAIN-KEYWORD` | `example` | ドメインに含まれる文字列 |
| `DOMAIN-WILDCARD` | `*.example.com` | `*` / `?`を使うワイルドカード |
| `DOMAIN-REGEX` | `^api[0-9]+\.example\.com$` | 正規表現 |
| `IP-CIDR` / `IP-CIDR6` | `192.0.2.0/24` / `2001:db8::/32` | 宛先IPの範囲 |
| `GEOIP` / `IP-ASN` | `CN` / `13335` | IPの地域または自律システム。データが必要 |
| `GEOSITE` | `category-ads-all` | 用意されたドメインデータのカテゴリ |
| `DST-PORT` / `SRC-PORT` | `443` / `10000-20000` | 宛先または送信元のポート |
| `NETWORK` | `TCP` / `UDP` | トランスポートの種類 |
| `RULE-SET` | `Work` | [ルールプロバイダ](./rule-providers)を参照 |
| `SUB-RULE` | `(NETWORK,UDP),UDP-Traffic` | [サブルール](./sub-rules)に進む |

宛先IPのルールの末尾に`no-resolve`を付けると、そのルールのためだけにドメインを解決することを避けられます。すでにわかっているIPの情報は、引き続き照合に使われます。DNSを無効にするものではありません。

ポートの最大値は65535です。バージョン1.0.23から、`DST-PORT,20000-70000,Proxy`のように最大値を超えるポートのルールがあると、構成全体を読み込めません。以前はエラーにならず、別のポートに一致していました。ルールプロバイダの中では、その行だけが読み飛ばされます。

## 条件の組み合わせと接続元の情報 {#combined-conditions-and-source-metadata}

`AND`はすべての条件、`OR`はいずれかの条件に一致したときに成立し、`NOT`は条件を反転します。アウトバウンドは、`AND,((NETWORK,UDP),(DST-PORT,443)),REJECT`のように、入れ子の条件の後に書きます。

`SRC-IP-CIDR`、`SRC-GEOIP`、`SRC-IP-ASN`は送信元のアドレスを照合します。`IN-NAME`、`IN-TYPE`、`IN-PORT`、`IN-USER`はインバウンドの情報を照合します。どの情報が得られるかは、実際の入口によって変わります。アプリを識別するものではありません。プロセスによる振り分けのプラットフォーム差は次のとおりです。

## プロセスによる振り分け {#process-routing}

**macOSでは、プロセス名、プロセスパス、UIDで振り分けられます**。ただし、接続によってはプロセスの情報を取得できないことがあります。

iOS／iPadOSとtvOSでは、これらのプロセス情報による振り分けは確実には機能しません。代わりに、宛先のドメイン、IP、ポート、ネットワークの種類を使ってください。プロセスの正規表現やワイルドカードのルールは、空のプロセス情報にも一致することがあります。`.*`や`*`に一致しても、アプリを識別できたことにはなりません。対応していないUIDのルールは、これらのプラットフォームでは取り除かれます。UIDの条件を含む論理ルールも、全体が取り除かれることがあります。

アプリの署名やTeam IDは、ここでのルールの照合には使えません。

ルールのリソースは[ルールプロバイダ](./rule-providers)、名前を付けたルールのまとまりは[サブルール](./sub-rules)をご覧ください。

<ConfigFieldMatrix lang="ja" category="rules" />

参考：[mihomo](https://wiki.metacubex.one/config/rules/)
