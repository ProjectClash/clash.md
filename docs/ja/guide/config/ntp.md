---
title: NTP
---

# NTP

コアがプロトコルのために時計のずれを必要とするときにNTPを有効にします。通常は既定の設定で
十分です。

```yaml
ntp:
  enable: true
  server: time.apple.com
  port: 123
  interval: 30
  write-to-system: false
  dialer-proxy: DIRECT
```

| 項目 | 設定の仕方 |
| --- | --- |
| `enable` | 時刻同期を有効にする |
| `server` / `port` | NTPサーバとUDPのポート。この例は`time.apple.com:123` |
| `interval` | 同期の間隔を**分**で指定。ここでは30分 |
| `dialer-proxy` | リクエストを出すアウトバウンド。UDPに対応したノードが必要 |
| `write-to-system` | Appleのプラットフォームでは常に無効で、デバイスの時刻は変わりません |

同期に失敗する場合は、UDPの接続性と選択中のアウトバウンドを確かめてください。

## プラットフォームごとの動きと項目の状態

NTPはプロトコルに時計のずれを渡すもので、デバイスの時刻は変えません。

<ConfigFieldMatrix lang="ja" category="ntp" />

参考：[mihomo](https://wiki.metacubex.one/config/ntp/)。
