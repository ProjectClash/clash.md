---
title: Snell
---

# Snell

サーバのバージョンに明示的に合わせてください。ClashはSnellのv1からv6に対応しており、
バージョン5はv4の互換の経路で動きます。ShadowTLS、Restls、JLSで包む場合も、それぞれの
パスワード、バージョン、関連するパラメータが必要です。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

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

Snell v6のサーバでは`version: 6`を設定します。`mode`と`user-key`は、サーバがそれらを
使うときだけ追加します。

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

上流のmihomoも1.19.34からv6と`mode`に対応していますが、`user-key`はありません。サーバが
ユーザーキーを要求する場合、そのノードはClashでしか動きません。

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `psk` | サーバの事前共有鍵。v6では12〜255バイトが必要です。 |
| `version` | サーバのバージョンに合わせます。最初の例はv4です。バージョン5はv4の互換の経路を使い、v5のネイティブのクライアントではありません。バージョン6はv6のネイティブのクライアントを使います。 |
| `udp` | UDPにはv3、v4、v6が必要で、v1/v2は対応していません。 |
| `reuse` | v4、v5、v6で任意の接続の再利用。 |
| `mode` | v6専用で、サーバと一致させる必要があります。`default`（省略時）は暗号化して形を整え、`unshaped`は形を整えずに暗号化し、`unsafe-raw`は暗号化しないため、別の層がすでに接続を守っている場合にだけ使います。v1〜v5のノードでこれを設定すると、SDK v1.19.34-clash.1以降はエラーになり、それ以前のバージョンでは無視されるだけでした。項目を削除してください。 |
| `user-key` | v6専用で、サーバからユーザーキーを割り当てられた場合に入れます（最大255バイト）。v1〜v5のノードでは無視されます。 |
| `obfs-opts` | サーバ側の難読化があるときだけ、対応するmode、host、その他のオプションを追加します。v6には単純なHTTP/TLSの難読化がありません。`mode`がそれに代わるためで、ShadowTLS、Restls、JLSによる包みは引き続き使えます。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/snell/)。
