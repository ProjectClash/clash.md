---
title: ZeroTier
---

# ZeroTier

networkをご自分のZeroTierのネットワークIDに置き換え、そのコントローラでクライアントを
承認してください。到達できる接続先はネットワークのルートが決め、参加するだけでは
インターネットの出口にはなりません。身元の保存領域を消した場合は、承認し直しが必要に
なることがあります。

## ノードの例

このノードを構成のproxiesの一覧に統合します。例のアドレス、識別情報、認証情報は
置き換えてください。Nodeの名前を変えたら、グループからの参照も更新してください。

```yaml
proxies:
  - name: Node
    type: zerotier
    network: "0123456789abcdef"
    udp: true
```

UDPが必要なときは`udp: true`を明示してください。このリファレンスのバージョンでは、省略
しても有効になりません。

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `network` | 16桁の16進数のネットワークID。文字列として保つため引用符で囲みます。 |
| `state-dir` | 任意の、ノードの身元の保存ディレクトリ。 |
| `identity-secret` | 任意の、秘密の身元の中身の全体。ファイルのパスではありません。秘密鍵を含み、身元の検証を通る必要があります。省略すると`state-dir`で管理している身元を使い続けます。同じ身元を同時に動く2つのノードで使い回さないでください。 |
| `planet` | 必要な場合、アプリから読める独自のPlanetファイルのパス。 |
| `mtu` / `physical-mtu` | トンネルと物理UDPのペイロードのMTU。通常は既定のままにします。 |
| `remote-dns-resolve` / `dns` | 遠隔での解決が必要なとき、仮想ネットワーク経由で届くDNSを使います。 |
| `ip-stack` | このノードの中のネットワークスタック。iOS、iPadOS版1.0.14、macOS版1.0.16、tvOS版1.0.17以降はネットワークスタックが1つで、`mode`に`auto`、`gvisor`、`mips`のどれを書いてもこれまでどおり接続してそのスタックで動き、設定が効果を持たないことをアプリが知らせます。`congestion-controller`はTCPの輻輳制御で、cubic（既定）、reno、bbrから選び、bbr3はbbrとして動きます。 |

[グループとルール](../proxies#complete-configuration) · [共通の項目](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/zerotier/)。

`identity-secret`の項目は[Clash Coreのスナップショット7ea70d1](https://github.com/ProjectClash/Clash)
と突き合わせて確認しました。
