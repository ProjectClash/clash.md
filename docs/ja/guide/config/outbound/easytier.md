---
title: EasyTier
description: Clash Coreスナップショット7ea70d1のEasyTierアウトバウンドをmacOSで設定する方法。ピア、IPv4、DNS、プラットフォームごとの制限を説明します。
---

# EasyTier {#easytier}

EasyTierは、1つ以上のピアを通じて仮想ネットワークに参加します。通常の`server` / `port`フィールドの代わりに、`type: easytier`とネットワークの識別情報、ピアのURIを指定します。ネットワークに参加しただけで、インターネットへの出口が使えるようになるわけではありません。

::: warning 対応プラットフォーム
Clash Core SDKの**スナップショット7ea70d1**では、macOS用スライスにEasyTierが含まれています。iOS、iPadOS、tvOS用のスライスには含まれません。これらのプラットフォームでは、ノードは**REJECTのプレースホルダ**として読み込まれ、そこを通る接続はすべて拒否されます。構成を読み込めても、プロトコルに対応しているとは限りません。このSDKを組み込んだバージョンのクライアントを使ってください。SDKのリリースとApp Storeのアプリのバージョンは別のものです。
:::

## ノードの例 {#node-example}

macOSで、このノードを構成の既存の`proxies`リストに加えます。ネットワークの識別情報とピアのアドレスは、ネットワーク管理者から渡された値に置き換えてください。`Node`の名前を変える場合は、プロキシグループ、ルール、DNS側の参照も合わせて変更します。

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

この例はノードの部分だけで、完全なプロファイルではありません。選択用のグループに加えるか、ルールから直接参照してください。[構成全体の書き方](../proxies#complete-configuration)もご覧ください。

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `network-name` | 必須のネットワーク名です。参加するネットワークに合わせます。 |
| `network-secret` | ネットワークの共有シークレットに合わせます。 |
| `peers` | 入口となるピアのURIのリストです（例：`tcp://peer.example.com:11010`、`udp://peer.example.com:11010`）。リスナーを設定しない場合は、ピアが少なくとも1つ必要です。Clash Coreが公開ピアに自動でつなぐことはありません。 |
| `hostname` | 仮想ネットワーク内で知らせる名前です。 |
| `ipv4` / `dhcp` | `10.144.0.2/24`のように仮想ネットワークのIPv4アドレスを指定するか、`dhcp: true`を使います。`ipv4`が空の場合、DHCPは自動で有効になります。 |
| `udp` | このアウトバウンドでUDP通信を運ぶ場合は`true`にします。省略すると無効のままです。ピアのURIで使うトランスポートとは別の設定です。 |
| `listeners` / `no-listener` | 既定ではリスナーを開きません。`no-listener: true`は、空でない`listeners`リストと併用できません。リストなしで`no-listener: false`を明示すると、`tcp://0.0.0.0:11010`を開きます。 |
| `mapped-listeners` | ポートマッピングを設定した場合に、外部から到達できるリスナーのURIです。 |
| `exit-nodes` | 出口ノードの、仮想ネットワーク内のIPv4アドレスです。リモートのノード側で、必要な出口の経路を提供するよう設定しておく必要があります。 |
| `proxy-networks` | 仮想ネットワークに広告する、ローカルのIPv4サブネットのCIDRです。Clashのルーティングルールの代わりにはなりません。 |
| `instance-name` / `state-dir` | インスタンス名の既定はノード名です。保存先の既定は、コアのデータディレクトリにある`easytier/<name>`で、`instance_id`を保存します。アプリに許可された、書き込み可能なパスでなければなりません。 |
| `tld-dns-zone` | 仮想ネットワークのDNSサフィックスです。既定は`et.net.`です。下のDNSの例をご覧ください。 |
| `secure-mode` | Noiseによるエンドツーエンド暗号化を有効にします。ローカルの鍵、またはピアのURIで`peer-public-key`を指定すると自動で有効になります。これらのフィールドは`secure-mode: false`と併用できません。 |
| `local-private-key` / `local-public-key` | 識別用のX25519鍵をBase64で指定します。任意です。公開鍵を指定する場合は秘密鍵も必要です。通常、公開鍵は秘密鍵から導き出せます。`instance_id`を保存するだけでは、この鍵ペアは固定されません。 |

ほかにも、任意の設定として`accept-dns`、`enable-exit-node`、`enable-encryption`、`encryption-algorithm`、`private-mode`、`latency-first`、`disable-p2p`、`enable-kcp-proxy`、`disable-kcp-input`、`enable-quic-proxy`、`disable-quic-input`、`mtu`があります。ネットワークの設計に合う場合だけ設定してください。このデバイスを出口にしたり、サブネットを広告したりできるかどうかは、プラットフォームのルーティングと権限にも左右されます。

## 仮想ネットワークのDNSとルーティング {#overlay-dns-and-routing}

macOSでは、`easytier://Node`と書くと、`Node`という名前のEasyTierノードが知っているホスト名を解決できます。次の項目を既存のDNSポリシーとルールのリストに加えてください。ルールは、残りをすべて受ける`MATCH`ルールより前に置き、サブネットは実際のネットワークの範囲に置き換えます。

```yaml
dns:
  nameserver-policy:
    '+.et.net': easytier://Node
rules:
  - DOMAIN-SUFFIX,et.net,Node
  - IP-CIDR,10.144.0.0/24,Node,no-resolve
```

このリゾルバが答えるのは、仮想ネットワークのIPv4のAレコードとIPv4のPTRの問い合わせです。一般的なパブリックDNSリゾルバではありません。`tld-dns-zone`を変える場合は、DNSポリシーとドメインのルールも一緒に変更します。PTRを引くには、該当する`in-addr.arpa`の逆引きゾーンもこのリゾルバに向けてください。上の例が対象とするのは`et.net`です。

iOS、iPadOS、tvOSでは、Appleのトンネル設定によって、DNSリゾルバのリストから`easytier://`とその別名`et://`が取り除かれます。リゾルバが1つも残らないドメインポリシーは「名前が存在しない」というエラーを返し、ほかのリゾルバも入っているリストでは残りがそのまま使われます。EasyTierのプレースホルダでは、仮想ネットワークのDNSを使えません。

仮想ネットワークが現在運べるのは**IPv4だけ**です。`ip-version`は、土台となるピア接続でIPv4とIPv6のどちらを優先するかを決めるもので、仮想ネットワークのIPv6を有効にするものではありません。Clash CoreはEasyTierを動かすときに2つ目のシステムTUNデバイスを作らず、通信は引き続きClashのグループとルールに従います。設定したら、仮想ネットワーク内の実際に到達できるサービスにつないで確かめてください。ノードが読み込めたことや、公開インターネットへのレイテンシのテストだけでは、経路が使えることの確認になりません。

## 参照したバージョン {#reference-version}

2026-09-24に、[Clash Coreスナップショット7ea70d1](https://github.com/ProjectClash/Clash/releases)（リビジョン`7ea70d15bf8b67257928efe45c12f16d4ffc9f61`）と照合しました。参照元：[ノードのフィールドとランタイム](https://github.com/ProjectClash/Clash)、[検証と既定値](https://github.com/ProjectClash/Clash)、[モバイル版のプレースホルダ](https://github.com/ProjectClash/Clash)、[モバイル版のDNS処理](https://github.com/ProjectClash/Clash)、[Apple SDKのビルド設定](https://github.com/ProjectClash/Clash)。

ライセンスについて：SDKに組み込まれているEasyTierコア（macOS用スライスのみ）のビルド元コミットは、上流で公開されていません。[SDK v1.19.34-clash.1](https://github.com/ProjectClash/Clash/releases/tag/v1.19.34-clash.1)以降は、代わりにEasyTierの公開コミット`2abb1676b475`のソースをSDKに同梱し、ライセンスファイルにもその旨を記載しています。
