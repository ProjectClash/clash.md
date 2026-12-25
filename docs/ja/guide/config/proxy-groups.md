---
title: プロキシグループ
---

# プロキシグループ {#proxy-groups}

グループは、アウトバウンドの選択肢をまとめて名前を付けたもので、ルーティングルールから参照します。次の例の`Proxy`では、レイテンシによる自動選択と直接接続のどちらかを選べます。`Subscription`は[プロキシプロバイダ](./proxy-providers)で定義してください。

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

YAMLを書きたくない場合は、アプリでグループを作成・編集できます：[iPhoneとiPad](/ja/guide/ios#policy-groups)、[Mac](/ja/guide/macos#policy-groups)。

## 選択の種類 {#selection-types}

| `type` | 選び方 | 設定する項目 |
| --- | --- | --- |
| `select` | アプリでノードまたはグループを選ぶ | `proxies`または`use` |
| `url-test` | 測定したレイテンシをもとに自動で選ぶ | メンバー、`url`、`interval`。`tolerance`は切り替えの許容差（ミリ秒） |
| `fallback` | 上から順に、最初に使えるメンバーを選ぶ | メンバー、`url`、`interval`。優先したいノードを先頭に置く |
| `load-balance` | 接続を振り分ける | メンバー、`url`、`interval`、`strategy` |

負荷分散では`consistent-hashing`、`round-robin`、`sticky-sessions`を使えます。それぞれ、ハッシュによる割り当て、順番に回す方式、セッションの維持です。`consistent-hashing`か`sticky-sessions`に`hash-key: in-user`を加えると、認証済みのインバウンドユーザーごとに、アクセスするサイトが変わっても同じ出口を使い続けます。認証済みユーザーのない接続は、これまでどおり割り当てられます。`round-robin`はハッシュを使わないため、この設定は使えません。プロキシチェーンにするには、ノードの[`dialer-proxy`](./outbound/dialer-proxy)を使います。

## メンバーとヘルスチェック {#membership-and-health-checks}

| フィールド | 設定方法 |
| --- | --- |
| `name` | 重複しないグループ名。ルールとグループから参照 |
| `proxies` | ノード名、ほかのグループ名、`DIRECT`などの組み込みアウトバウンドのリスト。循環しないようにする |
| `use` | プロキシプロバイダ名のリスト |
| `include-all-proxies` / `include-all-providers` | すべてのノード、またはすべてのプロバイダを含める。`include-all`は両方を含める |
| `filter` / `exclude-filter` | 取り込んだ候補を、名前の正規表現で絞り込む、または除外する |
| `url` | ヘルスチェックのURL。テストするノード経由で接続できるもの |
| `interval` / `timeout` | 確認の間隔は秒、タイムアウトはミリ秒 |
| `lazy` | 有効にすると、使っていないグループの定期的な確認を省ける |
| `expected-status` | 期待するHTTPステータス。例：`204`、`200/204` |
| `disable-udp` | このグループでUDPを無効にする |

プロバイダには`health-check`を明示的に設定してください。グループに`url`を明記すると、`use`で参照したプロバイダにも確認を登録できます。すでに設定されている確認用のURLと間隔、`lazy`は、確認の実行タイミングに影響します。

## プラットフォーム別の動作と対応状況 {#platform-behavior-and-field-status}

ヘルスチェックは、lazyの動作、システムによる一時停止、リソースの状況に左右されます。間隔を設定しても、毎回すべての確認が行われるとは限りません。以前のrelayグループは廃止されました。プロキシチェーンにはdialer-proxyを使ってください。

<ConfigFieldMatrix lang="ja" category="proxy-groups" />

参考：[mihomo](https://wiki.metacubex.one/config/proxy-groups/)
