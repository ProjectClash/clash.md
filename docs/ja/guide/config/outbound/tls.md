---
title: TLSと証明書
---

# TLSと証明書 {#tls-and-certificates}

TLSのオプションはノードに書き、そのプロトコルが対応しているフィールドだけを使います。サーバのアドレス、TLS名、HTTPのHostは、それぞれ違っていてもかまいません。どれもサービスに合わせてください。

## 共通フィールド {#common-fields}

| フィールド | 使い方 |
| --- | --- |
| `tls` | TLSを使うかどうかを選べるタイプ（HTTP、SOCKS5、VMess、VLESSなど）で、TLSを有効にします。Trojan、AnyTLS、NaiveProxyは最初からTLSを使います |
| `sni` / `servername` | TLSハンドシェイクの名前です。VMessとVLESSはservername、ほかのほとんどのタイプはsniを使います |
| `alpn` | `[h2, http/1.1]`のようなプロトコルのリストです。サーバに合わせます |
| `skip-cert-verify` | 通常は省略するかfalseのままにして、証明書を検証します。[NaiveProxy](./naive#unsupported)のノードは常に検証します |
| `name-cert-verify` | SNIを変えずに、証明書の検証に使う名前だけを変更します |
| `fingerprint` | 証明書全体のSHA-256フィンガープリントです。公開鍵やブラウザのフィンガープリントではありません |
| `client-fingerprint` | 対応するプロトコルで使う、chromeなどのクライアントのハンドシェイクの特徴です。サーバ証明書の代わりにはなりません |
| `certificate` / `private-key` | サーバがmTLSを求める場合に、クライアントのPEM証明書と鍵、または読み取れるパスを対で指定します |

## VLESSとREALITY {#vless-with-reality}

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

uuid、servername、public-key、short-idは、サービスから渡された値に置き換えます。flowは、Visionが有効なサービスの場合だけ残してください。通常のTLSではreality-optsを削除します。これらのフィールドを書いても、サーバがREALITYに変わるわけではありません。

## ECHとTLSのラッパー {#ech-and-tls-wrappers}

`ech-opts.enable: true`でECHを有効にします。configには、サービスのECH設定をBase64で指定します。省略すると、DNSからの取得を試みます。使えるかどうかは、プロトコルとサーバによります。

ShadowTLS、Restls、JLSでは、それぞれshadow-tls-opts、restls-opts、jls-optsを使います。どれも対応するサービスが必要です。たとえば、対応するノードでShadowTLS v3を使う場合は、次のように書きます。

```yaml
shadow-tls-opts:
  version: 3
  password: YOUR_SHADOWTLS_PASSWORD
```

このパスワードはノードのパスワードとは別です。SNIには、ノードのsniまたはservernameが使われます。複数のラッパーを同時に有効にしないでください。Snellではobfs-opts、Shadowsocksではプラグインの設定を使います。

証明書のエラーが出たら、設定を変える前に、ホスト名、デバイスの時刻、証明書チェーン、古くなったフィンガープリントを確認してください。

参考：[mihomo](https://wiki.metacubex.one/config/proxies/tls/)
