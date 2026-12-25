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
    table-type: prefer_ascii
    httpmask:
      disable: true
    enable-pure-downlink: false
```

## パディング {#padding}

バージョン1.0.23から、Sudokuノードは指定がなければパディングを加えません。以前は、何も書かなくても10〜30%のパディングが加わっていました。これからもパディングを使う場合は、ノードに`padding-rate`を加えます。

```yaml
proxies:
  - name: Node
    type: sudoku
    # ...
    padding-rate: 0.3 # 最大30%のパディング
```

- 0から1までの数を書いてください。範囲を外れると、構成を読み込めません。
- `padding-min`と`padding-max`は、もう効果がありません。ノードに残っていても、これまでどおり接続できます。削除してかまいません。
- iPhone、iPad、Macでは、ノードエディタの「パディングの割合」でも設定できます。
- バージョン1.0.22以前では`padding-rate`は無視されます。代わりに`padding-min`と`padding-max`を0〜100の整数で指定します。

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `key` | サービスから渡された共有鍵、またはプロトコル専用の16進数の鍵を使います。一般的なPEM形式の秘密鍵ではありません。 |
| `aead-method` | chacha20-poly1305、aes-128-gcm、noneのいずれかです。サーバに合わせます。 |
| `padding-rate` | 加えるパディングの上限です。0〜1で指定し、既定の0ではパディングを加えません。バージョン1.0.23から使えます。[上の説明](#padding)をご覧ください。 |
| `table-type` | prefer_ascii、prefer_entropy、up_ascii_down_entropy、up_entropy_down_asciiのいずれかです。 |
| `httpmask` | HTTPで包む場合に有効にします。mode、tls、host、path-rootをサーバに合わせます。 |
| `enable-pure-downlink` | 下りのモードです。サーバに合わせる必要があります。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/sudoku/)
