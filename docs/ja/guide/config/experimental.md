---
title: 実験的機能
---

# 実験的機能 {#experimental-configuration}

実験的なオプションは、特定の互換性の問題に対処するためのものです。次の動作が必要なければ、セクションごと省略してください。

```yaml
experimental:
  quic-go-disable-gso: false
  quic-go-disable-ecn: false
  dialer-ip4p-convert: false
```

| フィールド | 効果 |
| --- | --- |
| `quic-go-disable-gso` | `true`にすると、QUICの実装にGSOのパケット分割を使わないよう求める |
| `quic-go-disable-ecn` | `true`にすると、QUICでECNの輻輳通知を使わないよう求める |
| `dialer-ip4p-convert` | IP4Pで表されたアドレスの変換を有効にする。サーバがIP4Pを使う場合だけ設定 |
| `fingerprints` | 効果のない以前のフィールド。証明書のフィンガープリントは該当するノードで設定 |

問題に関係するオプションだけを変更し、新しい接続で確認してください。

## プラットフォーム別の動作と対応状況 {#platform-behavior-and-field-status}

quic-go-disable-ecnとquic-go-disable-gsoで設定した状態は、拡張機能のプロセスが終了するまで残ることがあります。falseにする、再読み込みする、再接続する、のいずれでも、すぐに元に戻るとは限りません。

<ConfigFieldMatrix lang="ja" category="experimental" />

参考：[mihomo](https://wiki.metacubex.one/config/experimental/)
