---
title: ルールプロバイダ
---

# ルールプロバイダ {#rule-providers}

ルールプロバイダは、照合する条件をまとめたものです。中には条件だけを書き、アウトバウンドはルーティングルールの`RULE-SET`で選びます。次の例の`Proxy`は、定義済みのノードかグループに置き換えてください。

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

## 形式の選び方 {#choosing-a-format}

| `behavior` | 項目の例 | 用途 |
| --- | --- | --- |
| `domain` | `+.example.com` | ドメインのパターン |
| `ipcidr` | `192.0.2.0/24` | IPの範囲 |
| `classical` | `DOMAIN-SUFFIX,example.com` | ルーティングルールの条件。アウトバウンド名は書かない |

リモートの`format: yaml`ファイルでは、項目を`payload:`の下に書きます。`format: text`は1行に1項目です。`format: mrs`はバイナリ形式で、`domain`か`ipcidr`に対応します。通常のテキストとしては書けません。

## リモートのルールプロバイダ {#remote-rule-provider}

```yaml
rule-providers:
  Work:
    type: http
    url: https://rules.example.com/work.yaml
    interval: 86400
    behavior: domain
    format: yaml
```

ダウンロードする`work.yaml`の内容は次のとおりです。

```yaml
payload:
  - '+.example.com'
  - 'intranet.example.net'
```

| フィールド | 設定方法 |
| --- | --- |
| `type` | `http`、`file`、`inline`のいずれか |
| `url` | HTTPリソースのアドレス |
| `path` | ローカルファイルまたはキャッシュのパス。HTTPプロバイダでは省略可。それぞれ別のパスにする |
| `interval` | 更新間隔（秒） |
| `proxy` | ダウンロードに使う既存のノードまたはグループ |
| `header` | HTTPヘッダー。値はリストで書く |
| `size-limit` | ダウンロードの上限（バイト）。`0`ならここでは制限しない |
| `payload` | `inline`で直接書くルール |

`behavior`はリソースの内容に合わせてください。ダウンロードしたルールセットが通信に一致しないときは、形式、`RULE-SET`に書いたプロバイダ名、ルールの順序を確認します。

## プラットフォーム別の動作と対応状況 {#platform-behavior-and-field-status}

リモートのルールは、アプリが事前に用意する場合と、起動後に読み込む場合があります。大きなルールセットの更新がバックグラウンドでダウンロードされたら、Clashを一度開くと新しい内容に切り替わります。tvOSはキャッシュを消去することがあるため、リソースはいつでもダウンロードし直せるようにしておく必要があります。

<ConfigFieldMatrix lang="ja" category="rule-providers" />

参考：[mihomo](https://wiki.metacubex.one/config/rule-providers/)
