---
title: プロキシグループ
---

# プロキシグループ

グループは、振り分けのルールに名前付きのアウトバウンドの選択肢を渡します。ここでは
`Proxy`で、レイテンシに基づく自動の経路と直接接続を選べるようにしています。
`Subscription`は[プロキシプロバイダ](./proxy-providers)で定義します。

```yaml
proxy-groups:
  - name: Proxy
    type: select
    proxies: [Auto, DIRECT]
  - name: Auto
    type: url-test
    use: [Subscription]
    url: https://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
rules:
  - MATCH,Proxy
```

## 選択の種類

| `type` | 選び方 | 設定 |
| --- | --- | --- |
| `select` | アプリでノードかグループを選ぶ | `proxies`または`use` |
| `url-test` | 測ったレイテンシで選ぶ | メンバー、`url`、`interval`。`tolerance`は切り替えるかどうかの差をミリ秒で指定 |
| `fallback` | 順番のうち最初に動くメンバー | メンバー、`url`、`interval`。優先するノードを先頭に置きます |
| `load-balance` | 接続を分散する | メンバー、`url`、`interval`、`strategy` |

負荷分散は、ハッシュによる振り分け、順番に回す方式、セッションの固定に対応し、
`consistent-hashing`、`round-robin`、`sticky-sessions`を指定します。
`consistent-hashing`か`sticky-sessions`では`hash-key: in-user`を追加すると、認証された
インバウンドの利用者ごとに同じ出口を使い続けられます。訪れるサイトが変わっても同じです。
認証された利用者のいない接続は、これまでどおり割り当てられます。`round-robin`は
ハッシュを使わないため、これを指定できません。チェーン接続にはノードの
[`dialer-proxy`](./outbound/dialer-proxy)を使ってください。

## メンバーとヘルスチェック

| 項目 | 設定の仕方 |
| --- | --- |
| `name` | グループの一意な名前。ルールとグループが参照します |
| `proxies` | ノード名、ほかのグループ、`DIRECT`のような組み込みの一覧。循環を作らないでください |
| `use` | プロキシプロバイダ名の一覧 |
| `include-all-proxies` / `include-all-providers` | すべてのノード、またはすべてのプロバイダを含める。`include-all`は両方を含みます |
| `filter` / `exclude-filter` | 取り込む候補を名前の正規表現で絞り込む、または除外する |
| `url` | テストするノードから届くヘルスチェックのURL |
| `interval` / `timeout` | 確認の間隔を秒、タイムアウトをミリ秒で指定 |
| `lazy` | 有効にすると、使われていないグループは定時の確認を飛ばせます |
| `expected-status` | 期待するHTTPのステータス。`204`や`200/204`のように書きます |
| `disable-udp` | このグループでUDPを無効にする |

`health-check`はプロバイダ側で明示的に設定してください。明示的な`url`を持つグループは、
`use`で参照するプロバイダにも確認を登録できます。既存の確認URL、間隔、`lazy`が、
その予定の組み方に影響します。

## プラットフォームごとの動きと項目の状態

ヘルスチェックはlazyの動き、システムの一時停止、リソースの状況に左右され、間隔どおりに
毎回完全に確認されるとは限りません。従来のrelayグループは削除されました。チェーン接続には
dialer-proxyを使ってください。

<ConfigFieldMatrix lang="ja" category="proxy-groups" />

参考：[mihomo](https://wiki.metacubex.one/config/proxy-groups/)。
