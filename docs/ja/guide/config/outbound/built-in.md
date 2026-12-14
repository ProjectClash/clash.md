---
title: 組み込みアウトバウンド
---

# 組み込みアウトバウンド

ルールは、直接接続のためのDIRECTと、サーバの認証情報なしで接続を拒否するREJECTを使えます。

```yaml
rules:
  - DOMAIN-SUFFIX,blocked.example,REJECT
  - MATCH,DIRECT
```

追加の設定には名前付きのノードを定義します。種類の値は小文字です。

```yaml
proxies:
  - name: Direct-IPv4
    type: direct
    ip-version: ipv4
  - name: Internal-DNS
    type: dns
```

Directは接続先にそのまま接続します。DNSはDNSの要求を内部の解決サーバに送るもので、通常の
Webサイトの通信を運ぶことはできません。解決サーバは[DNS](../dns)で設定します。

## ルールをもう一度評価する

Rematchは、名前に印を付けて照合をやり直したり、target-sub-ruleで名前付きのサブルールに
入ったりできます。この例はexample.comの通信に印を付けて、そのあと直接接続に振り分けます。

```yaml
proxies:
  - name: Mark-Work
    type: rematch
    target-rematch-name: work
rules:
  - REMATCH-NAME,work,DIRECT
  - DOMAIN-SUFFIX,example.com,Mark-Work
  - MATCH,DIRECT
```

循環を防ぐため、印を扱うルールを、印を付けるルールより前に置いてください。通常の振り分け
では、rematchの層を挟まずに直接のルールを使えます。

参考：[mihomo](https://wiki.metacubex.one/config/proxies/direct/)。
