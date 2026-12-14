---
title: 一般構成
---

# 一般構成

全体に関わる設定は、YAMLの最上位に書きます。次の断片はルールによる振り分けを有効にし、
ポリシーの選択とFake IPの対応を保存します。ノード、グループ、DNS、ルールと組み合わせて
使ってください。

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

## モードとログ

| 項目 | 値・単位 | 選び方 |
| --- | --- | --- |
| `mode` | `rule`、`global`、`direct` | ルールで振り分ける、グローバルのアウトバウンドを使う、直接接続するのいずれか。通常は`rule` |
| `log-level` | `silent`、`error`、`warning`、`info`、`debug` | 普段は`info`、原因を調べるときだけ一時的に`debug` |
| `ipv6` | 真偽値 | IPv6を使うかどうか。省略時は`true`。Apple TVではアプリのIPスタックの設定も働きます |
| `unified-delay` | 真偽値 | 統合レイテンシテスト。このクライアントでは既定で有効 |
| `tcp-concurrent` | 真偽値 | 解決したアドレスへのTCP接続を同時に試す |
| `find-process-mode` | `strict`、`always`、`off` | 必要に応じて問い合わせる、常に試す、無効にするのいずれか。プロセスのルールは主にmacOSで働きます |
| `keep-alive-idle` / `keep-alive-interval` | 秒 | TCPキープアライブの待ち時間と確認の間隔。特別な事情がなければ既定のまま |
| `disable-keep-alive` | 真偽値 | TCPキープアライブを無効にする |

ポートは[インバウンド](./inbounds)、`hosts`は[DNS](./dns)、独自の信頼とコントローラへの
アクセスは[セキュリティ](./security)を見てください。

## プラットフォームごとの動きと項目の状態

- **IPv6：** iPhone、iPad、MacにはIPスタックの設定がなくなり、以前に保存した選択も
  適用されないため、`ipv6`と`dns.ipv6`は書かれたとおりに動きます。Apple TVにはIPスタックの
  ページが残っており、そこでも設定が働きます。`dns.ipv6`の既定はfalseなので、既定では
  アプリにIPv6アドレスが渡りません。トンネルがIPv6を扱うかどうかは、
  [TUN](./inbound#which-ipv6-settings-are-separate)を見てください。
- **レイテンシのテスト：** `unified-delay`は省略時に有効で、明示的に`false`と書くと無効に
  なります。
- **プロセスによる振り分け：** macOSはプロセス名、パス、UIDを問い合わせられます。
  iOS/tvOSでは、接続先のドメイン、IP、ポート、ネットワーク種別を使ってください。
  [ルーティングルール](/ja/guide/config/rules)を見てください。
- **地理データ：** リソースはClashが管理します。`geo-auto-update`はオフのままで、
  `geo-update-interval`を書いても定期更新は有効になりません。iOS/tvOSは事前コンパイル済みの
  リソースを使うため、ローダーや照合方法の一部の指定は書かれたとおりには働きません。
- **フィンガープリント：** 従来の`global-client-fingerprint`は全体には効きません。対応する
  アウトバウンドのプロトコルで`client-fingerprint`を使ってください。

外部コントローラとダッシュボードは踏み込んだ設定で、通常の接続には必要ありません。
使う前に[アクセスの保護についての案内](/ja/guide/config/security)を読んでください。

<ConfigFieldMatrix lang="ja" category="general" />

## 実行時の状態を保存する {#saving-runtime-state}

`profile.store-selected`はコアのポリシーの選択を、`profile.store-fake-ip`はFake IPの対応を
保存します。どちらも省略時は有効で、明示的に`false`と書くと該当するキャッシュを保存
しなくなります。プロファイルの構成ファイルを保存するものではありません。

保存には持続的なストレージも必要です。tvOSはキャッシュを消すことがあるため、以前の選択や
対応が失われることがあります。

<ConfigFieldMatrix lang="ja" category="profile" />

参考：[mihomo](https://wiki.metacubex.one/config/general/)。
