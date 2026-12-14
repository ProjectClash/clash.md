---
title: TLSと証明書
---

# TLSと証明書

TLSのオプションはノードに置き、そのプロトコルが対応する項目を使ってください。サーバの
アドレス、TLSの名前、HTTPのHostは別々になりうるので、それぞれをサービスに合わせます。

## 共通の項目

| 項目 | 使い方 |
| --- | --- |
| `tls` | HTTP、SOCKS5、VMess、VLESSなどで任意のTLSを有効にします。TrojanとAnyTLSはすでにTLSを使っています |
| `sni` / `servername` | TLSのハンドシェイクの名前。VMessとVLESSはservername、ほかの多くの種類はsniを使います |
| `alpn` | `[h2, http/1.1]`のようなプロトコルの一覧。サーバに合わせます |
| `skip-cert-verify` | 通常は省略するかfalseにして証明書を検証します |
| `name-cert-verify` | SNIを変えずに、証明書の検証に使う名前を上書きします |
| `fingerprint` | 証明書のSHA-256のフィンガープリントの全体。公開鍵やブラウザのフィンガープリントではありません |
| `client-fingerprint` | 対応するプロトコルでのchromeなどのクライアントのハンドシェイクのプロファイル。サーバ証明書の代わりにはなりません |
| `certificate` / `private-key` | サーバがmTLSを要求する場合の、クライアントのPEM証明書と鍵の組、または読めるパス |

## REALITYを使うVLESS

```yaml
proxies:
  - name: Reality-Node
    type: vless
    server: proxy.example.com
    port: 443
    uuid: 00000000-0000-4000-8000-000000000001
    network: tcp
    tls: true
    servername: cover.example.com
    client-fingerprint: chrome
    flow: xtls-rprx-vision
    reality-opts:
      public-key: SERVER_REALITY_PUBLIC_KEY
      short-id: "0123456789abcdef"
    udp: true
```

uuid、servername、public-key、short-idはサービスの値に置き換えてください。flowはVisionを
有効にしたサービスでだけ残します。通常のTLSではreality-optsを外してください。これらの
項目でサーバをREALITYに変えることはできません。

## ECHとTLSの包み

`ech-opts.enable: true`でECHを有効にします。configにはサービスのBase64のECHの設定を
入れるか、DNSでの発見を試すために省略します。使えるかどうかはプロトコルとサーバに
よります。

ShadowTLS、Restls、JLSはshadow-tls-opts、restls-opts、jls-optsを使います。どれも対応する
サービスが必要です。たとえばShadowTLS v3を使う対応ノードでは、次のように書けます。

```yaml
shadow-tls-opts:
  version: 3
  password: YOUR_SHADOWTLS_PASSWORD
```

このパスワードはノードのパスワードとは別です。SNIはノードのsniかservernameから取ります。
複数の包みを同時に有効にしないでください。Snellはobfs-optsを、Shadowsocksはプラグインの
設定を使います。

証明書のエラーが出たら、設定を変える前に、ホスト名、デバイスの時刻、証明書の連鎖、古く
なったフィンガープリントを確かめてください。

参考：[mihomo](https://wiki.metacubex.one/config/proxies/tls/)。
