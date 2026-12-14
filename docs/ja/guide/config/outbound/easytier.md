---
title: EasyTier
description: macOSのClash Coreスナップショット7ea70d1でEasyTierのアウトバウンドを設定します。peers、IPv4、DNS、プラットフォームの制限も含みます。
---

# EasyTier

EasyTierは1つ以上のピアを通じて仮想ネットワークに参加します。通常の`server` / `port`の
項目ではなく、`type: easytier`とネットワークの識別情報、ピアのURIを使います。ネットワークに
参加しても、インターネットの出口が自動でできるわけではありません。

::: warning プラットフォームの対応
Clash Core SDKの**スナップショット7ea70d1**では、macOSのスライスにEasyTierが含まれて
います。iOS、iPadOS、tvOSのスライスには含まれておらず、ノードを**REJECTの置き換え**として
受け付け、そこへ振り分けた接続をすべて拒否します。構成の取り込みに成功しても、プロトコルに
対応している証拠にはなりません。このSDKを含むクライアントのバージョンを使ってください。
SDKのリリースはApp Storeのアプリのバージョンとは別です。
:::

## ノードの例

macOSで、このノードを構成の既存の`proxies`の一覧に統合します。ネットワークの識別情報と
ピアのアドレスは、ネットワークの管理者から受け取った値に置き換えてください。`Node`の
名前を変えたら、グループ、ルール、DNSからの参照も更新してください。

```yaml
proxies:
  - name: Node
    type: easytier
    network-name: YOUR_NETWORK_NAME
    network-secret: YOUR_NETWORK_SECRET
    hostname: clash-mac
    dhcp: true
    peers:
      - tcp://peer.example.com:11010
    no-listener: true
    udp: true
```

この例はノードの断片で、完成したプロファイルではありません。選択用のグループに加えるか、
ルールから直接参照してください。[構成の全体の構造](../proxies#complete-configuration)を
見てください。

## プロトコルの項目

| 項目 | 設定の仕方 |
| --- | --- |
| `network-name` | 必須のネットワーク名。参加するネットワークに合わせます。 |
| `network-secret` | ネットワークの共有シークレットに合わせます。 |
| `peers` | 入口のピアのURIの一覧。`tcp://peer.example.com:11010`や`udp://peer.example.com:11010`のように書きます。リスナーを設定しない場合は少なくとも1つのピアが必要です。Clash Coreが公開ピアに暗黙で接続することはありません。 |
| `hostname` | 仮想ネットワークの中で名乗る名前。 |
| `ipv4` / `dhcp` | `10.144.0.2/24`のようなオーバーレイのIPv4アドレスを設定するか、`dhcp: true`を使います。`ipv4`が空だとDHCPが自動で有効になります。 |
| `udp` | このアウトバウンドでUDPの通信を運ぶなら`true`。省略すると無効のままです。ピアのURIが使うトランスポートとは別です。 |
| `listeners` / `no-listener` | 既定ではリスナーを開きません。`no-listener: true`は空でない`listeners`の一覧とは併用できません。一覧なしで`no-listener: false`を明示すると、`tcp://0.0.0.0:11010`を開きます。 |
| `mapped-listeners` | ポートの割り当てを設定した場合の、外から届くリスナーのURI。 |
| `exit-nodes` | 出口ノードのオーバーレイのIPv4アドレス。相手のノードが、必要な出口のルートを提供するよう設定されている必要があります。 |
| `proxy-networks` | 仮想ネットワークに広告するローカルのIPv4サブネットのCIDR。Clashの振り分けのルールの代わりにはなりません。 |
| `instance-name` / `state-dir` | インスタンス名の既定はノード名です。保存先の既定はコアのデータディレクトリの`easytier/<name>`で、`instance_id`を保ちます。アプリから書ける許可されたパスである必要があります。 |
| `tld-dns-zone` | オーバーレイのDNSの接尾辞。既定は`et.net.`です。下のDNSの例を見てください。 |
| `secure-mode` | Noiseによる端末間の暗号化を有効にします。ローカルの鍵か、ピアのURIの`peer-public-key`を指定すると自動で有効になり、それらの項目は`secure-mode: false`と併用できません。 |
| `local-private-key` / `local-public-key` | 任意の、Base64のX25519の身元の鍵。公開鍵には秘密鍵が必要で、通常は公開鍵を導けます。`instance_id`を保存するだけでは、この鍵の組は固定されません。 |

そのほかの任意の制御として、`accept-dns`、`enable-exit-node`、`enable-encryption`、
`encryption-algorithm`、`private-mode`、`latency-first`、`disable-p2p`、
`enable-kcp-proxy`、`disable-kcp-input`、`enable-quic-proxy`、`disable-quic-input`、`mtu`
があります。ネットワークの設計に合うときだけ設定してください。ローカルの出口を有効に
したりサブネットを広告したりするには、プラットフォームの経路と許可も必要です。

## オーバーレイのDNSとルーティング {#overlay-dns-and-routing}

macOSでは、`easytier://Node`で`Node`という名前のEasyTierノードが知っているホスト名を
解決できます。これらの項目は、既存のDNSのポリシーとルールの一覧に統合してください。
ルールは受け皿の`MATCH`より前に置き、サブネットはネットワークの実際の範囲に置き換えます。

```yaml
dns:
  nameserver-policy:
    '+.et.net': easytier://Node
rules:
  - DOMAIN-SUFFIX,et.net,Node
  - IP-CIDR,10.144.0.0/24,Node,no-resolve
```

この解決サーバはオーバーレイのIPv4のAレコードとIPv4のPTR参照に答え、一般的な公開DNSでは
ありません。`tld-dns-zone`を変える場合は、DNSのポリシーとドメインのルールを一緒に変えて
ください。PTR参照では、該当する`in-addr.arpa`の逆引きのゾーンもこの解決サーバへ振り分ける
必要があります。上の例が対象にしているのは`et.net`です。

iOS、iPadOS、tvOSでは、Appleのトンネルの設定がDNSの解決サーバの一覧から`easytier://`と
その別名の`et://`を取り除きます。解決サーバがなくなったドメインのポリシーは名前解決の
エラーを返し、混在した一覧ではほかの解決サーバが残ります。EasyTierの置き換えは
オーバーレイのDNSを提供できません。

オーバーレイが運ぶのは**IPv4のみ**です。`ip-version`は下にあるピアへの接続の優先を
決めるもので、オーバーレイのIPv6を有効にするものではありません。Clash Coreは2つ目の
システムのTUNデバイスを作らずにEasyTierを動かし、通信はClashのグループとルールに
従います。設定したあとは、実際に届くオーバーレイのサービスで確かめてください。ノードの
読み込みに成功したことや、公衆インターネットへのレイテンシの計測だけでは、経路を確かめた
ことになりません。

## 基準バージョン

2026-09-24に[Clash Coreのスナップショット7ea70d1](https://github.com/ProjectClash/Clash/releases)、
リビジョン`7ea70d15bf8b67257928efe45c12f16d4ffc9f61`と突き合わせて確認しました。
出典：[ノードの項目と実行時](https://github.com/ProjectClash/Clash)、
[検証と既定値](https://github.com/ProjectClash/Clash)、
[モバイル向けの置き換え](https://github.com/ProjectClash/Clash)、
[モバイルのDNSの扱い](https://github.com/ProjectClash/Clash)、
[Apple SDKのビルド設定](https://github.com/ProjectClash/Clash)。

ライセンスの注記：上流は、SDKに組み込まれたEasyTierコア（macOSのスライスのみ）の
ビルドのコミットを公開していません。
[SDK v1.19.34-clash.1](https://github.com/ProjectClash/Clash/releases/tag/v1.19.34-clash.1)
以降、SDKは代わりにEasyTierの公開コミット`2abb1676b475`のソースを同梱し、ライセンスの
ファイルにもその旨が書かれています。
