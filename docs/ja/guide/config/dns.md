---
title: DNS構成
---

# DNS構成

DNSの設定では、名前解決に使うサーバを選び、アプリに実際のIPを渡すかFake IPを渡すかを
決めます。次の断片はDoHを使います。解決サーバは、自分のネットワークから届くサービスに
置き換えてください。

```yaml
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 1.1.1.1
  nameserver:
    - https://cloudflare-dns.com/dns-query
  proxy-server-nameserver:
    - https://cloudflare-dns.com/dns-query
  fake-ip-filter:
    - '+.lan'
    - '+.local'
```

## 解決サーバの役割

| 項目 | 何を解決するか | 使う場面 |
| --- | --- | --- |
| `default-nameserver` | DNSサービスのホスト名 | 名前で指定したDoH/DoTのエンドポイント向けの、IPによる起動用の解決サーバ |
| `nameserver` | 通常の接続先 | 既定の解決サーバの一覧 |
| `nameserver-policy` | 指定したドメイン | 社内ドメインや特定のサイトに別のDNSを使う |
| `proxy-server-nameserver` | プロキシサーバのホスト名 | DNSとプロキシの依存が循環するのを防ぐ。とくにルールに従うDNSを使うとき |
| `proxy-server-nameserver-policy` | 特定のプロキシのホスト名 | `proxy-server-nameserver`が空でない必要があります |
| `direct-nameserver` | 直接接続の接続先 | 直接接続用に別の解決サーバを使う |
| `direct-nameserver-follow-policy` | 直接接続の解決にポリシーを使うか | `direct-nameserver`がある場合だけ意味があります |
| `fallback` / `fallback-filter` | 条件に応じた別の応答 | ドメインや最初の応答で選ぶもので、タイムアウト後の再試行とは違います |

解決サーバの形式には、`1.1.1.1`（UDP）、`tcp://1.1.1.1`、`tls://1.1.1.1`（DoT）、
`https://cloudflare-dns.com/dns-query`（DoH）があります。標準以外のポートはアドレスに
含めてください。`system`はシステムのDNSを使います。Appleでの動きは下に書きます。

## ドメインのポリシー、hosts、解決のモード

```yaml
hosts:
  printer.home.arpa: 192.168.1.20
dns:
  use-hosts: true
  nameserver-policy:
    '+.home.arpa': 192.168.1.1
```

これは既存の構成に統合してください。`hosts`は最上位で、`nameserver-policy`は既存の`dns`
セクションの中に置き、セクションを重複して増やさないでください。LANのアドレスは、自分の
デバイスと解決サーバのアドレスに置き換えます。

`enhanced-mode: fake-ip`は対応付けたアドレスを返し、`redir-host`は実際の応答を使います。
`fake-ip-filter-mode: blacklist`では一致するドメインが実際のIPを受け取り、`whitelist`では
一致するドメインだけがFake IPを受け取ります。範囲とTTLは通常そのままにしておいてください。

## macOSでのEasyTierオーバーレイDNS

Macでは、`easytier://<node-name>`でEasyTierオーバーレイのホスト名を解決できます。たとえば
`nameserver-policy`の項目に`easytier://Node`と書きます。名前はEasyTierのアウトバウンドと
一致している必要があります。この解決サーバはオーバーレイのIPv4のAレコードとIPv4のPTR
参照向けで、一般的な公開DNSではありません。iOS/iPadOS/tvOSのSDKにはEasyTierの実装が
含まれていません。[EasyTierのDNSとルーティングの例](./outbound/easytier#overlay-dns-and-routing)
を見てください。

## DNSをルーティングルールに従わせる

既存のDNSセクションに`respect-rules: true`を追加し、独立して届く
`proxy-server-nameserver`を残してください。選択したプロキシが先に接続できる必要が
あります。`prefer-h3`と気軽に組み合わせないでください。

`cache-algorithm`は`lru`か`arc`を受け付けます。`ipv6: false`はAAAAの応答に影響し、
Apple TVではアプリのIPスタックの設定も働きます。

## プラットフォームごとの動きと項目の状態 {#platform-behavior-and-field-status}

接続中はDNSが有効なまま動きます。systemとdhcpのソースは、接続前に取得した解決サーバの
アドレスを優先します。使えない項目は取り除くか補い、ポリシーがすべてのアドレスを失うと
名前解決のエラーを返すことがあります。`dns.ipv6`の既定はfalseなので、既定ではアプリに
IPv6アドレス（AAAA）が渡りません。全体の`ipv6`にも左右されます。iPhone、iPad、Macでは
書かれたとおりに動き、Apple TVではアプリのIPスタックの設定も働きます。

iPhone、iPad、Apple TVでは、`cache-max-size`を省略するか0にすると、各解決サーバが最大
1024件の応答をキャッシュします。macOSと上流のmihomoは4096件です。それ以外の値を書いた
場合はその値が使われます。

DNSのlistenは追加のTCP/UDPのDNSサービスを開くもので、通常の利用には不要です。プロキシの
認証、allow-lan、コントローラのシークレットは、これに対する一様な保護にはなりません。

<ConfigFieldMatrix lang="ja" category="dns" />

参考：[mihomo](https://wiki.metacubex.one/config/dns/)。
