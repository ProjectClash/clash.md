---
title: ルールプロバイダ
---

# ルールプロバイダ

ルールプロバイダは、一致の条件をまとめたものです。中身は条件で、どのアウトバウンドに
送るかは`RULE-SET`のルーティングルールが決めます。下の`Proxy`は、定義済みのノードか
グループに置き換えてください。

```yaml
rule-providers:
  Work:
    type: inline
    behavior: classical
    payload:
      - DOMAIN-SUFFIX,example.com
      - IP-CIDR,192.0.2.0/24,no-resolve
rules:
  - RULE-SET,Work,DIRECT
  - MATCH,Proxy
```

## 形式の選び方

| `behavior` | 項目の例 | 用途 |
| --- | --- | --- |
| `domain` | `+.example.com` | ドメインのパターン |
| `ipcidr` | `192.0.2.0/24` | IPの範囲 |
| `classical` | `DOMAIN-SUFFIX,example.com` | アウトバウンド名を書かない、ルーティングルールの条件 |

リモートの`format: yaml`は、項目を`payload:`で包みます。`format: text`は1行に1項目です。
`format: mrs`はバイナリで、`domain`か`ipcidr`に対応します。テキストとして書かないで
ください。

## リモートのルールプロバイダ

```yaml
rule-providers:
  Work:
    type: http
    url: https://rules.example.com/work.yaml
    interval: 86400
    behavior: domain
    format: yaml
```

ダウンロードした`work.yaml`の中身は次のとおりです。

```yaml
payload:
  - '+.example.com'
  - 'intranet.example.net'
```

| 項目 | 設定の仕方 |
| --- | --- |
| `type` | `http`、`file`、`inline` |
| `url` | HTTPのリソースのアドレス |
| `path` | ローカルのファイルまたはキャッシュのパス。HTTPプロバイダでは省略できます。パスは別々にしてください |
| `interval` | 更新の間隔を秒で指定 |
| `proxy` | ダウンロードに使う既存のノードかグループ |
| `header` | 一覧の値を持つHTTPヘッダー |
| `size-limit` | ダウンロードの上限をバイトで指定。`0`はここでは上限なし |
| `payload` | `inline`で埋め込むルール |

`behavior`はリソースの中身に合わせてください。ダウンロードしたセットが通信に一致しない
場合は、その形式、`RULE-SET`に書いたプロバイダ名、ルールの並び順を確かめてください。

## プラットフォームごとの動きと項目の状態

リモートのルールは、アプリが用意する場合と、起動後に読み込む場合があります。事前
コンパイルされたルールの更新は、次に構成を有効にしたときに反映されることがあります。
tvOSはキャッシュを消すことがあるため、リソースはダウンロードできる状態にしておく必要が
あります。

<ConfigFieldMatrix lang="ja" category="rule-providers" />

参考：[mihomo](https://wiki.metacubex.one/config/rule-providers/)。
