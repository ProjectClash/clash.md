---
title: プロキシプロバイダ
---

# プロキシプロバイダ

プロキシプロバイダは、ノードのまとまりを読み込みます。`url`を、ノードのYAMLを返す
サブスクリプションの接続先に置き換えてください。グループの`use`がプロバイダの名前を
参照します。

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

## プロバイダの項目

| 項目 | 設定の仕方 |
| --- | --- |
| プロバイダ名 | 例では`Subscription`。一意である必要があります |
| `type` | `http`はダウンロード、`file`はローカルのリソースの読み込み、`inline`はノードを直接埋め込みます |
| `url` | HTTPプロバイダのダウンロード先 |
| `path` | ローカルのリソースまたはキャッシュのパス。プロバイダ間でパスを共有しないでください。HTTPプロバイダはクライアントに任せるため省略できます |
| `interval` | リソースの更新の間隔を秒で指定。ヘルスチェックとは別です |
| `proxy` | ダウンロードに使うノードかグループ。読み込み前のこのプロバイダに依存しないでください |
| `header` | 一覧の値を持つリクエストヘッダー。`Authorization: ["Bearer YOUR_TOKEN"]`のように書きます |
| `filter` / `exclude-filter` | ノード名を含める、または除外する正規表現 |
| `override` | 取り込んだノードのオプションを置き換える。`additional-prefix`と`additional-suffix`は名前の区別に役立ちます |
| `health-check` | `enable`、`url`、秒の`interval`、ミリ秒の`timeout`、必要時だけ確認する`lazy` |

## ダウンロードするファイルの形式

ダウンロードしたYAMLには`proxies`の一覧が入っています。各項目は
[アウトバウンドプロキシ](./proxies)の形式に従います。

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

`type: inline`では`url`を省き、ノードの一覧をプロバイダの`payload`に置きます。`file`では
`path`に、アプリから読める用意されたリソースを指定します。

## プラットフォームごとの動きと項目の状態

リモートのリソースは、アプリが用意する場合と、接続後にコアが読み込む場合があります。
ノードがそろわないときはプロバイダの状態を確かめてください。tvOSはキャッシュを消すことが
あるため、リモートのリソースはダウンロードできる状態にしておく必要があります。

<ConfigFieldMatrix lang="ja" category="proxy-providers" />

参考：[mihomo](https://wiki.metacubex.one/config/proxy-providers/)。
