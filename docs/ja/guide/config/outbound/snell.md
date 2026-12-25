---
title: Snell
---

# Snell {#snell}

サーバのバージョンに合わせて、versionを明示してください。ClashはSnell v1〜v6に対応しています。v5はv4互換の方式で動作します。ShadowTLS、Restls、JLSで包む場合は、それぞれのパスワード、バージョン、関連するパラメータも必要です。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: snell
    server: proxy.example.com
    port: 443
    psk: YOUR_PSK
    version: 4
    udp: true
```

Snell v6のサーバでは`version: 6`にします。`mode`と`user-key`は、サーバで使っている場合だけ加えてください。

```yaml
proxies:
  - name: Node v6
    type: snell
    server: proxy.example.com
    port: 443
    psk: YOUR_PSK
    version: 6
    udp: true
```

上流のmihomoも1.19.34からv6と`mode`に対応していますが、`user-key`はありません。サーバがユーザーキーを求める場合、そのノードはClashでしか使えません。

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `psk` | サーバの事前共有鍵です。v6では12〜255バイトが必要です。 |
| `version` | サーバのバージョンに合わせます。最初の例ではv4を使っています。バージョン5はネイティブのv5クライアントではなく、v4互換の方式で動作します。バージョン6はネイティブのv6クライアントを使います。 |
| `udp` | UDPにはv3、v4、v6のいずれかが必要です。v1/v2では使えません。 |
| `reuse` | v4、v5、v6で接続を再利用します。任意です。 |
| `mode` | v6専用です。サーバに合わせる必要があります。`default`（省略時）は暗号化と通信の整形を行い、`unshaped`は整形せずに暗号化だけを行います。`unsafe-raw`は暗号化しないため、別の層で接続が保護されている場合だけ使ってください。v1〜v5のノードに書くと、SDK v1.19.34-clash.1以降ではエラーになります。それより前のバージョンでは無視されるだけです。このフィールドは削除してください。 |
| `user-key` | v6専用です。サーバからユーザーキーを割り当てられた場合に、255バイト以内で入力します。v1〜v5のノードでは無視されます。 |
| `obfs-opts` | サーバ側で難読化を使っている場合だけ加え、mode、hostなどのオプションもサーバに合わせます。v6では`mode`に置き換わったため、簡易的なHTTP/TLSの難読化は使えません。ShadowTLS、Restls、JLSで包む方法は引き続き使えます。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/snell/)。
