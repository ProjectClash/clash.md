---
title: Sudoku
---

# Sudoku {#sudoku}

この例ではHTTPMaskを無効にし、それに対応する素の接続を使います。CDNやリバースプロキシを使う場合は、ポートを443に変えるだけでなく、サーバの設定に合わせてhttpmaskを設定してください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: sudoku
    server: proxy.example.com
    port: 443
    key: YOUR_CLIENT_KEY
    aead-method: chacha20-poly1305
    padding-min: 2
    padding-max: 7
    table-type: prefer_ascii
    httpmask:
      disable: true
    enable-pure-downlink: false
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `key` | サービスから渡された共有鍵、またはプロトコル専用の16進数の鍵を使います。一般的なPEM形式の秘密鍵ではありません。 |
| `aead-method` | chacha20-poly1305、aes-128-gcm、noneのいずれかです。サーバに合わせます。 |
| `padding-min` / `padding-max` | パディングの割合（0〜100）です。最大値は最小値以上にします。 |
| `table-type` | prefer_ascii、prefer_entropy、up_ascii_down_entropy、up_entropy_down_asciiのいずれかです。 |
| `httpmask` | HTTPで包む場合に有効にします。mode、tls、host、path-rootをサーバに合わせます。 |
| `enable-pure-downlink` | 下りのモードです。サーバに合わせる必要があります。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/sudoku/)。
