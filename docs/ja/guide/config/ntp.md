---
title: NTP
---

# NTP {#ntp}

プロトコルのためにコアが時刻のずれを補正する必要があるとき、NTPを有効にします。通常は既定の設定で十分です。

```yaml
ntp:
  enable: true
  server: time.apple.com
  port: 123
  interval: 30
  write-to-system: false
  dialer-proxy: DIRECT
```

| フィールド | 設定方法 |
| --- | --- |
| `enable` | 時刻同期を有効にする |
| `server` / `port` | NTPサーバとUDPポート。この例では`time.apple.com:123` |
| `interval` | 同期の間隔。単位は**分**で、この例では30 |
| `dialer-proxy` | 問い合わせに使うアウトバウンド。別のノードを使う場合はUDP対応が必要 |
| `write-to-system` | Appleプラットフォームでは常に無効。デバイスの時刻は変わらない |

同期できないときは、UDPで通信できるかと、選んだアウトバウンドを確認してください。

## プラットフォーム別の動作と対応状況 {#platform-behavior-and-field-status}

NTPは時刻のずれをプロトコルに伝えるだけで、デバイスの時刻は変更しません。

<ConfigFieldMatrix lang="ja" category="ntp" />

参考：[mihomo](https://wiki.metacubex.one/config/ntp/)
