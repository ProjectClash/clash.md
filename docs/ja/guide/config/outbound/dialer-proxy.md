---
title: dialer-proxyによるプロキシチェーン
---

# dialer-proxyによるプロキシチェーン {#chaining-with-dialer-proxy}

dialer-proxyは、そのノードにつなぐときに使うアウトバウンドを指定します。次の例では、デバイス → Entry → Exit → 宛先の順に通ります。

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

2台のサーバのアドレスと認証情報を、どちらも実際の値に置き換えてください。Exitへの接続はEntryが確立するため、dialer-proxyはExitに書きます。グループ名も指定できますが、たどった先が同じノードに戻らないようにしてください。

QUICのように外側のトランスポートがUDPを必要とする場合は、途中のアウトバウンドがそのUDP通信を運べなければなりません。まずは、この例のような通常のTCPのチェーンから試してください。単独で使えるノードでも、どのチェーンでも組み合わせられるとは限りません。

参考：[mihomo](https://wiki.metacubex.one/config/proxies/dialer-proxy/)。
