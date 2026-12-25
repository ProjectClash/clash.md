---
title: ドメインスニッフィング
---

# ドメインスニッフィング {#domain-sniffing}

スニッフィングは、HTTP、TLS、QUICの見える情報からドメインを読み取ろうとする機能です。IPしかわからない接続にも、ドメインのルールを使えるようになります。次の例では検出を有効にし、接続先は元のまま変えません。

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

| フィールド | 使い方 |
| --- | --- |
| `enable` | スニッフィングを有効にする |
| `sniff` | `HTTP`、`TLS`、`QUIC`ごとに`ports`を設定。ポートのほか、`8000-9000`のような範囲も指定できる。最大は65535で、バージョン1.0.23からは、超えると構成を読み込めない |
| `parse-pure-ip` | ドメインがわからない通信でもスニッフィングを試みる |
| `force-dns-mapping` | redir-hostでDNSマッピングのある通信でも必ず試みる |
| `override-destination` | 検出したドメインで接続先を置き換えることを許可。プロトコルごとの値が全体の設定より優先 |
| `force-domain` | 指定したドメインで必ず試みる |
| `skip-domain` | 指定したドメインを対象外にする |
| `skip-src-address` / `skip-dst-address` | 送信元または宛先のIP範囲を対象外にする |

スニッフィングを有効にしてから使えなくなったサービスがあれば、対象外にするか、接続先の置き換えを無効にしてみてください。暗号化されたハンドシェイクでドメインが隠れていると、読み取れるとは限りません。

## プラットフォーム別の動作と対応状況 {#platform-behavior-and-field-status}

新しい構成ではsniffer.sniffを使ってください。以前のsniffingとport-whitelistは、sniffが空のときだけ使われ、sniffと合わせて適用されることはありません。

<ConfigFieldMatrix lang="ja" category="sniffer" />

参考：[mihomo](https://wiki.metacubex.one/config/sniff/)
