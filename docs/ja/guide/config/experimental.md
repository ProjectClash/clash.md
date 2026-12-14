---
title: 実験的な構成
---

# 実験的な構成

実験的なオプションは、特定の互換性の必要に応えるためのものです。これらの動きが必要で
なければ、セクションごと省いてください。

```yaml
experimental:
  quic-go-disable-gso: false
  quic-go-disable-ecn: false
  dialer-ip4p-convert: false
```

| 項目 | 効果 |
| --- | --- |
| `quic-go-disable-gso` | `true`にすると、QUICの実装でGSOによるパケット分割を無効にするよう要求します |
| `quic-go-disable-ecn` | `true`にすると、QUICでECNによる輻輳通知を無効にするよう要求します |
| `dialer-ip4p-convert` | IP4P形式のアドレス変換を、それを使うサーバに限って有効にします |
| `fingerprints` | 効果のない従来の項目。証明書のフィンガープリントは該当するノードで設定してください |

問題に関係するオプションだけを変え、新しい接続で確かめてください。

## プラットフォームごとの動きと項目の状態

`quic-go-disable-ecn`と`quic-go-disable-gso`で設定したフラグは、拡張のプロセスが終了する
まで残ることがあります。falseに戻す、読み込み直す、再接続するだけでは、すぐに元へ戻る
保証はありません。

<ConfigFieldMatrix lang="ja" category="experimental" />

参考：[mihomo](https://wiki.metacubex.one/config/experimental/)。
