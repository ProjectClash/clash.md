---
title: 組み込みのアウトバウンド
---

# 組み込みのアウトバウンド {#built-in-outbounds}

ルールでは、直接接続するDIRECTと、接続を拒否するREJECTを使えます。サーバの認証情報は要りません。

```yaml
rules:
  - DOMAIN-SUFFIX,blocked.example,REJECT
  - MATCH,DIRECT
```

設定を加えたいときは、名前を付けたノードとして定義します。typeの値は小文字で書きます。

```yaml
proxies:
  - name: Direct-IPv4
    type: direct
    ip-version: ipv4
  - name: Internal-DNS
    type: dns
```

directは宛先そのものに直接接続します。dnsはDNSリクエストを内部のリゾルバに渡すもので、通常のWebサイトの通信は運べません。リゾルバは[DNS](../dns)で設定します。

## ルールをもう一度照合する {#match-rules-again}

rematchを使うと、接続に名前を付けて照合を最初からやり直したり、target-sub-ruleで指定したサブルールに進んだりできます。次の例では、example.comへの通信に印を付けてから直接接続します。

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

ループを防ぐため、印を処理するルールは、印を付けるルールより前に置きます。通常の振り分けなら、rematchを挟まず、そのままルールを書けば十分です。

参考：[mihomo](https://wiki.metacubex.one/config/proxies/direct/)
