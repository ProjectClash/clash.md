---
title: プロキシプロバイダ
---

# プロキシプロバイダ {#proxy-providers}

プロキシプロバイダは、ノードをまとめて読み込みます。`url`は、ノードのYAMLを返すサブスクリプションURLに置き換えてください。グループの`use`でプロバイダの名前を参照します。

```yaml
proxy-providers:
  Subscription:
    type: http
    url: https://subscription.example.com/nodes.yaml
    interval: 3600
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 300
      timeout: 5000
    override:
      additional-prefix: "Sub-"
proxy-groups:
  - name: Proxy
    type: select
    use: [Subscription]
rules:
  - MATCH,Proxy
```

## プロバイダのフィールド {#provider-fields}

| フィールド | 設定方法 |
| --- | --- |
| プロバイダ名 | 例では`Subscription`。重複しない名前にする |
| `type` | `http`はダウンロード、`file`はローカルのリソースの読み込み、`inline`はノードの直接記述 |
| `url` | HTTPプロバイダのダウンロード先 |
| `path` | ローカルのリソースまたはキャッシュのパス。プロバイダどうしで共有しない。HTTPプロバイダでは省略でき、クライアントが管理する |
| `interval` | リソースの更新間隔（秒）。ヘルスチェックの間隔とは別 |
| `proxy` | ダウンロードに使うノードまたはグループ。読み込み前のこのプロバイダ自身に頼る設定は避ける |
| `header` | リクエストヘッダー。値はリストで書く。例：`Authorization: ["Bearer YOUR_TOKEN"]` |
| `filter` / `exclude-filter` | ノード名を正規表現で絞り込む、または除外する |
| `override` | 読み込んだノードの設定を置き換える。`additional-prefix`と`additional-suffix`で名前を区別しやすくなる |
| `health-check` | `enable`、`url`、`interval`（秒）、`timeout`（ミリ秒）、使用時のみテストする`lazy` |

## ダウンロードするファイルの形式 {#downloaded-file-format}

ダウンロードするYAMLには`proxies`のリストが入ります。各項目の書き方は[アウトバウンドプロキシ](./proxies)と同じです。

```yaml
proxies:
  - name: Node-A
    type: trojan
    server: proxy.example.com
    port: 443
    password: YOUR_PASSWORD
    sni: proxy.example.com
    udp: true
```

`type: inline`では`url`を省略し、ノードのリストをプロバイダの`payload`に書きます。`file`では、アプリがアクセスできる場所に用意したリソースを`path`で指定します。

## プラットフォーム別の動作と対応状況 {#platform-behavior-and-field-status}

リモートのリソースは、アプリが事前に用意する場合と、接続後にコアが読み込む場合があります。ノードがまだ使えないときは、プロバイダの状態を確認してください。tvOSはキャッシュを消去することがあるため、リモートのリソースはいつでもダウンロードし直せるようにしておく必要があります。

<ConfigFieldMatrix lang="ja" category="proxy-providers" />

参考：[mihomo](https://wiki.metacubex.one/config/proxy-providers/)
