---
title: dialer-proxyによるチェーン接続
---

# dialer-proxyによるチェーン接続

dialer-proxyは、あるノードへの接続に使うアウトバウンドを選びます。この例は
デバイス → 入口 → 出口 → 接続先、という流れです。

```yaml
proxies:
  - name: Entry
    type: socks5
    server: entry.example.com
    port: 1080
    username: YOUR_ENTRY_USER
    password: YOUR_ENTRY_PASSWORD
  - name: Exit
    type: trojan
    server: exit.example.com
    port: 443
    password: YOUR_EXIT_PASSWORD
    sni: exit.example.com
    dialer-proxy: Entry
proxy-groups:
  - name: Proxy
    type: select
    proxies: [Exit]
rules:
  - MATCH,Proxy
```

接続先と認証情報は2つとも置き換えてください。Exitへの接続をEntryが確立するため、
dialer-proxyはExitに設定します。グループの名前も指定できますが、同じノードに戻ってくる
形にしてはいけません。

QUICのようにUDPを必要とする外側のトランスポートでは、途中のアウトバウンドがそのUDPの
通信を運ぶ必要があります。まずこの例のような普通のTCPのチェーンから始めてください。
単体で動くノードどうしでも、すべてのチェーンで組み合わせられるとは限りません。

参考：[mihomo](https://wiki.metacubex.one/config/proxies/dialer-proxy/)。
