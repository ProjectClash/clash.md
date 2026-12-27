---
title: 全般の設定
---

# 全般の設定 {#general-configuration}

全体に関わる設定は、YAMLの最上位に書きます。次の例では、ルールで通信を振り分け、グループでの選択とFake-IPのマッピングを保存します。ノード、グループ、DNS、ルールと組み合わせて使います。

```yaml
mode: rule
log-level: info
ipv6: false
unified-delay: true
tcp-concurrent: true
profile:
  store-selected: true
  store-fake-ip: true
```

## モードとログ {#modes-and-logging}

| フィールド | 値または単位 | 選び方 |
| --- | --- | --- |
| `mode` | `rule`、`global`、`direct` | ルールで振り分ける、グローバルのアウトバウンドを使う、直接接続する、の3つ。通常は`rule` |
| `log-level` | `silent`、`error`、`warning`、`info`、`debug` | 通常は`info`。問題を調べるときだけ一時的に`debug` |
| `ipv6` | 真偽値 | IPv6を使うかどうか。省略すると`true`。Apple TVではアプリの「IPスタック」の設定も適用 |
| `unified-delay` | 真偽値 | 統合レイテンシでテストする。このクライアントでは既定で有効 |
| `tcp-concurrent` | 真偽値 | 解決した複数のアドレスへ同時にTCP接続を試みる |
| `find-process-mode` | `strict`、`always`、`off` | 必要なときに調べる、常に試みる、無効にする。プロセスのルールは主にmacOS向け |
| `keep-alive-idle` / `keep-alive-interval` | 秒 | TCP Keep-Aliveを始めるまでのアイドル時間と確認の間隔。特に必要がなければ既定のまま |
| `disable-keep-alive` | 真偽値 | TCP Keep-Aliveを無効にする |

ポートは[インバウンド](./inbounds)、`hosts`は[DNS](./dns)、独自の証明書の信頼とコントローラへのアクセスは[セキュリティ](./security)をご覧ください。

## プラットフォーム別の動作と対応状況 {#platform-behavior-and-field-status}

- **IPv6**：iPhone、iPad、Macには「IPスタック」の設定がなくなり、以前保存した選択も適用されません。`ipv6`と`dns.ipv6`は書いたとおりに動作します。Apple TVには「IPスタック」のページが残っており、その設定も適用されます。`dns.ipv6`の既定値はfalseなので、既定ではアプリにIPv6アドレスは返りません。トンネルがIPv6を引き受けるかどうかは[TUN](./inbound#which-ipv6-settings-are-separate)をご覧ください。
- **レイテンシのテスト**：`unified-delay`は省略すると有効です。`false`と明記すると無効になります。
- **プロセスによる振り分け**：macOSではプロセスの名前、パス、UIDを調べられます。iOS／tvOSでは、宛先のドメイン、IP、ポート、またはネットワークの種類を使ってください。[ルーティングルール](/ja/guide/config/rules)をご覧ください。
- **ジオデータ**：iPhone、iPad、Macで`geo-auto-update: true`と書くと、Clashが`geo-update-interval`（時間単位、既定は24）ごとに`geox-url`から更新します。書かなければ、自動更新はしません。Apple TVはアプリに付属のデータを使います。iOS／tvOSではコンパイル済みのリソースを使うため、ローダーや照合方式の一部は書いたとおりには適用されません。
- **フィンガープリント**：以前からある`global-client-fingerprint`は、全体に対する効果がありません。対応するアウトバウンドプロトコルで`client-fingerprint`を使ってください。

外部コントローラとダッシュボードは上級者向けの設定で、通常の接続には必要ありません。使う前に[アクセス保護の説明](/ja/guide/config/security)をお読みください。

<ConfigFieldMatrix lang="ja" category="general" />

## 実行状態の保存 {#saving-runtime-state}

`profile.store-selected`はコアのグループでの選択を、`profile.store-fake-ip`はFake-IPのマッピングを保存します。どちらも省略すると有効で、`false`と明記すると該当するキャッシュが無効になります。プロファイルの構成ファイルを保存する設定ではありません。

保存には、消えない保存領域も必要です。tvOSはキャッシュを消去することがあり、以前の選択やマッピングが失われる場合があります。

<ConfigFieldMatrix lang="ja" category="profile" />

参考：[mihomo](https://wiki.metacubex.one/config/general/)
