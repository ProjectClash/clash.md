---
title: ルーティングルール
---

# ルーティングルール

ルールは、種類、条件、アウトバウンドからなります。この例を使う前に`Proxy`のノードか
グループを定義してください。`example.com`とそのサブドメインをプロキシ経由にし、指定した
LANの範囲を直接接続にし、それ以外のUDPのポート443の通信を拒否し、残りを直接接続にします。

```yaml
rules:
  - DOMAIN-SUFFIX,example.com,Proxy
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - AND,((NETWORK,UDP),(DST-PORT,443)),REJECT
  - MATCH,DIRECT
```

## 並び順とアウトバウンド

ルールは上から順に評価されるので、ドメインのルールがUDP 443のルールより前に来ます。
具体的な条件を先に、`MATCH`を最後に置いてください。アウトバウンドにはノード、グループ、
`DIRECT`、`REJECT`を使えます。残りの通信もプロキシ経由にするなら、最後のルールを
`MATCH,Proxy`に変えてください。

## よく使う条件

| 種類 | 条件の例 | 一致するもの |
| --- | --- | --- |
| `DOMAIN` | `www.example.com` | 完全一致するドメイン |
| `DOMAIN-SUFFIX` | `example.com` | ドメインとそのサブドメイン |
| `DOMAIN-KEYWORD` | `example` | ドメインに含まれる文字列 |
| `DOMAIN-WILDCARD` | `*.example.com` | `*` / `?`のワイルドカード |
| `DOMAIN-REGEX` | `^api[0-9]+\.example\.com$` | 正規表現 |
| `IP-CIDR` / `IP-CIDR6` | `192.0.2.0/24` / `2001:db8::/32` | 接続先のIP範囲 |
| `GEOIP` / `IP-ASN` | `CN` / `13335` | IPの地域や自律システム。データが必要です |
| `GEOSITE` | `category-ads-all` | 利用できるドメインのデータセットの分類 |
| `DST-PORT` / `SRC-PORT` | `443` / `10000-20000` | 接続先または送信元のポート |
| `NETWORK` | `TCP` / `UDP` | トランスポートの種類 |
| `RULE-SET` | `Work` | [ルールプロバイダ](./rule-providers)を参照 |
| `SUB-RULE` | `(NETWORK,UDP),UDP-Traffic` | [サブルール](./sub-rules)に入る |

接続先IPのルールに`no-resolve`を付けると、そのルールのためだけにドメインを解決することを
避けられます。すでに分かっているIPの情報では一致することがあり、DNSを無効にするものでは
ありません。

## 条件の組み合わせと送信元の情報

`AND`はすべての条件、`OR`はいずれかの条件、`NOT`は1つの条件の否定です。アウトバウンドは
入れ子の条件のあとに置きます。`AND,((NETWORK,UDP),(DST-PORT,443)),REJECT`のように書きます。

`SRC-IP-CIDR`、`SRC-GEOIP`、`SRC-IP-ASN`は送信元のアドレスに一致します。`IN-NAME`、
`IN-TYPE`、`IN-PORT`、`IN-USER`はインバウンドの情報に一致し、使えるかどうかは実際の入口に
よります。アプリを識別するものではありません。プロセスによる振り分けのプラットフォーム別の
違いは下に書きます。

## プロセスによる振り分け

**macOSはプロセス名、プロセスのパス、UIDによる振り分けに対応しています。** ただし接続に
よってはプロセスの情報が得られないことがあります。

iOS/iPadOSとtvOSでは、こうしたプロセスの識別情報で確実に振り分けることはできません。
代わりに接続先のドメイン、IP、ポート、ネットワーク種別を使ってください。プロセスの
正規表現やワイルドカードのルールは、空の識別情報にも一致しうるので、`.*`や`*`が一致しても
アプリを識別できた証拠にはなりません。対応していないUIDのルールはこれらのプラットフォーム
では取り除かれ、UIDの条件を含む論理ルールも丸ごと取り除かれることがあります。

ここではアプリの署名とTeam IDをルールの照合に使えません。

ルールのリソースは[ルールプロバイダ](./rule-providers)、名前付きのルールのまとまりは
[サブルール](./sub-rules)を見てください。

<ConfigFieldMatrix lang="ja" category="rules" />

参考：[mihomo](https://wiki.metacubex.one/config/rules/)。
