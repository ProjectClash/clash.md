---
title: ドメインスニッフィング
---

# ドメインスニッフィング

スニッフィングは、目に見えるHTTP、TLS、QUICのメタデータからドメインを取り出し、IPだけで
分かる接続にもドメインのルールを効かせる仕組みです。この例では、接続先をそのままにして
判定だけを有効にします。

```yaml
sniffer:
  enable: true
  parse-pure-ip: true
  override-destination: false
  sniff:
    HTTP:
      ports: [80, 8080]
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443]
  skip-domain:
    - '+.lan'
    - '+.local'
```

| 項目 | 使い方 |
| --- | --- |
| `enable` | スニッフィングを有効にする |
| `sniff` | `HTTP`、`TLS`、`QUIC`の`ports`を設定する。一覧にはポートか、`8000-9000`のような範囲を書ける |
| `parse-pure-ip` | ドメインの分からない通信もスニッフィングしてみる |
| `force-dns-mapping` | redir-hostのDNSで対応付けた通信でも強制的に試す |
| `override-destination` | 検出したドメインで接続先を置き換える。プロトコルごとの値が全体の設定より優先される |
| `force-domain` | 指定したドメインでは強制的に試す |
| `skip-domain` | 指定したドメインを飛ばす |
| `skip-src-address` / `skip-dst-address` | 送信元や接続先のIP範囲を飛ばす |

スニッフィングを有効にしたあとであるサービスが動かなくなったら、そのサービスを除外するか、
接続先の置き換えを無効にしてみてください。暗号化されたハンドシェイクが隠している場合、
スニッフィングでドメインを確実に取れるとは限りません。

## プラットフォームごとの動きと項目の状態

新しい構成では`sniffer.sniff`を使ってください。従来のスニッフィングとポートの許可一覧は、
`sniff`が空のときだけ働き、`sniff`と統合されることはありません。

<ConfigFieldMatrix lang="ja" category="sniffer" />

参考：[mihomo](https://wiki.metacubex.one/config/sniff/)。
