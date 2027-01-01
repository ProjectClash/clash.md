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
| `SUBNET` | `SSID:Home` | 接続中のWi-Fi。[SSIDで振り分ける](#route-by-ssid)を参照 |
| `RULE-SET` | `Work` | [ルールプロバイダ](./rule-providers)を参照 |
| `SUB-RULE` | `(NETWORK,UDP),UDP-Traffic` | [サブルール](./sub-rules)に進む |

宛先IPのルールの末尾に`no-resolve`を付けると、そのルールのためだけにドメインを解決することを避けられます。すでにわかっているIPの情報は、引き続き照合に使われます。DNSを無効にするものではありません。

ポートの最大値は65535です。バージョン1.0.23から、`DST-PORT,20000-70000,Proxy`のように最大値を超えるポートのルールがあると、構成全体を読み込めません。以前はエラーにならず、別のポートに一致していました。ルールプロバイダの中では、その行だけが読み飛ばされます。

## 条件の組み合わせと接続元の情報 {#combined-conditions-and-source-metadata}

`AND`はすべての条件、`OR`はいずれかの条件に一致したときに成立し、`NOT`は条件を反転します。アウトバウンドは、`AND,((NETWORK,UDP),(DST-PORT,443)),REJECT`のように、入れ子の条件の後に書きます。

`SRC-IP-CIDR`、`SRC-GEOIP`、`SRC-IP-ASN`は送信元のアドレスを照合します。`IN-NAME`、`IN-TYPE`、`IN-PORT`、`IN-USER`はインバウンドの情報を照合します。どの情報が得られるかは、実際の入口によって変わります。アプリを識別するものではありません。プロセスによる振り分けのプラットフォーム差は次のとおりです。

## SSIDで振り分ける {#route-by-ssid}

特定のWi-Fiにつないでいるときだけ経路を変えるには、`SUBNET`ルールを使います。次の例では、`example.com`は`Home`につないでいるときは直接接続し、ほかのネットワークでは`Proxy`を通ります。`Home`はお使いのWi-Fiの名前に置き換えてください。

```yaml
rules:
  - AND,((DOMAIN-SUFFIX,example.com),(SUBNET,SSID:Home)),DIRECT
  - DOMAIN-SUFFIX,example.com,Proxy
  - MATCH,DIRECT
```

| 書き方 | 一致する条件 |
| --- | --- |
| `SUBNET,SSID:Home` | `Home`という名前のWi-Fiに接続中。大文字と小文字を区別 |
| `SUBNET,SSID:Office*` | 名前がパターンに一致。`*`は任意の長さの文字列、`?`は半角の英数字か記号1文字 |
| `SUBNET,BSSID:00:11:22:33:44:55` | このアクセスポイントに接続中。大文字と小文字は区別せず、パターンも使用可 |
| `SUBNET,Home` | 短い書き方。名前、BSSID、ルーターのIPアドレスのどれかと完全に一致 |

| プラットフォーム | SSIDでの振り分け |
| --- | --- |
| iPhoneとiPad | 現在は非対応。`SSID:`と`BSSID:`は一致しない |
| Mac | ベータ版、1.0.23（229）以降で対応。位置情報の許可を求められたら許可する。macOSは、許可されたアプリにだけWi-Fiの名前を提供するため。Clashが位置情報を読み取ることはない |
| Apple TV | 非対応。システムがWi-Fiの名前を提供しないため。代わりに`SUBNET,ROUTER:192.168.1.1`のようにルーターのアドレスで照合できるが、ルーターのアドレスが同じほかのネットワークにも一致する |

- Wi-Fiを切り替えるとルールも自動で切り替わります。対象は新しい接続だけです。つないだ直後は、Clashが名前を読み取るまで`SSID:`のルールは一致しません。
- `NOT,((SUBNET,SSID:Home))`は「`Home`につないでいない」という意味です。名前を読み取れないときも一致するため、iPhone、iPad、Apple TVと、位置情報を許可していないMacでは常に一致します。
- Macで許可しなかった場合は、**システム設定 › プライバシーとセキュリティ › 位置情報サービス**でClashをオンにしてください。それまで`SSID:`と`BSSID:`は一致しませんが、ほかのルールは通常どおり動作します。
- Macでは、Clashを開いたままにしてください。ウィンドウは閉じてもかまいません。**終了（VPNは有効のまま）**を選ぶと、数秒後に`SSID:`と`BSSID:`は一致しなくなります。Clashを開き直せば元に戻ります。
- 名前にカンマが含まれる場合は、カンマの代わりに`?`を書きます。`AND`、`OR`、`NOT`の中では、かっこも同じように置き換えます。
- 複数のアクセスポイントが同じ名前を使っている場合は、`SSID:`を使ってください。その間を移動してもシステムがClashに知らせないことがあり、`BSSID:`は前のアクセスポイントのままになることがあります。
- Stashの`ssid-policy`とQuantumult Xの`ssid=`ポリシーは、ここでは効果がありません。上のルールに書き換えてください。

これらのルールは、[ルールプロバイダ](./rule-providers)、[サブルール](./sub-rules)、[モジュール](/ja/guide/modules#write-a-module)でも使えます。DNSサーバも同じように切り替えるには、[SSIDでDNSを選ぶ](./dns#choose-dns-by-ssid)をご覧ください。

## プロセスによる振り分け {#process-routing}

**macOSでは、プロセス名、プロセスパス、UIDで振り分けられます**。ただし、接続によってはプロセスの情報を取得できないことがあります。

iOS／iPadOSとtvOSでは、これらのプロセス情報による振り分けは確実には機能しません。代わりに、宛先のドメイン、IP、ポート、ネットワークの種類を使ってください。プロセスの正規表現やワイルドカードのルールは、空のプロセス情報にも一致することがあります。`.*`や`*`に一致しても、アプリを識別できたことにはなりません。対応していないUIDのルールは、これらのプラットフォームでは取り除かれます。UIDの条件を含む論理ルールも、全体が取り除かれることがあります。

アプリの署名やTeam IDは、ここでのルールの照合には使えません。

ルールのリソースは[ルールプロバイダ](./rule-providers)、名前を付けたルールのまとまりは[サブルール](./sub-rules)をご覧ください。

<ConfigFieldMatrix lang="ja" category="rules" />

参考：[mihomo](https://wiki.metacubex.one/config/rules/)
