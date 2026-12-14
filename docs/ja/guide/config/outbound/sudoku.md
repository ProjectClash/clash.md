---
title: Sudoku
---

# Sudoku

この例は、対応する生の接続のためにHTTPMaskを無効にしています。CDNやリバースプロキシを
通す場合は、ポートを443に変えるだけでなく、サーバの設定に合わせてhttpmaskを設定して
ください。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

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

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `key` | サービスが指定する共有鍵かプロトコル固有の16進数の鍵素材を使い、汎用のPEM秘密鍵は使いません。 |
| `aead-method` | chacha20-poly1305、aes-128-gcm、noneのいずれか。サーバに合わせます。 |
| `padding-min` / `padding-max` | 0〜100のパディングの割合。最大は最小を下回ってはいけません。 |
| `table-type` | prefer_ascii、prefer_entropy、up_ascii_down_entropy、up_entropy_down_ascii。 |
| `httpmask` | HTTPで包む場合に有効にし、mode、tls、host、path-rootをサーバに合わせます。 |
| `enable-pure-downlink` | ダウンリンクのモードをサーバに合わせる必要があります。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/sudoku/)。
