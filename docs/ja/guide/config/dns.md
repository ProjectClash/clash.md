---
title: DNSの設定
---

# DNSの設定 {#dns-configuration}

DNSの設定では、ドメイン名をどのリゾルバで解決するか、アプリに実IPとFake-IPのどちらを返すかを決めます。次の例ではDoHを使います。リゾルバは、お使いのネットワークから接続できるサービスに置き換えてください。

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

## リゾルバの役割 {#resolver-roles}

| フィールド | 解決するもの | 使う場面 |
| --- | --- | --- |
| `default-nameserver` | DNSサービス自体のホスト名 | DoH／DoTのアドレスをドメイン名で書くとき、IPで指定するブートストラップ用リゾルバ |
| `nameserver` | 通常の宛先 | 既定のリゾルバのリスト |
| `nameserver-policy` | 条件に一致するドメイン | 社内ドメインや特定のサイトだけ別のDNSを使うとき |
| `x-clash-ssid-nameservers` | 指定したWi-Fiに接続中の、通常の宛先ドメイン | 自宅や職場でそこのDNSを使うとき。[SSIDでDNSを選ぶ](#choose-dns-by-ssid)を参照 |
| `proxy-server-nameserver` | プロキシサーバのホスト名 | DNSとプロキシが互いを待つ循環を防ぐ。DNSもルールに従わせる場合は特に重要 |
| `proxy-server-nameserver-policy` | 特定のプロキシのホスト名 | `proxy-server-nameserver`が空でないことが条件 |
| `direct-nameserver` | 直接接続の宛先 | 直接接続だけ別のリゾルバを使うとき |
| `direct-nameserver-follow-policy` | 直接接続の名前解決でもポリシーに従うか | `direct-nameserver`を設定したときだけ意味を持つ |
| `fallback` / `fallback-filter` | 条件に応じて採用する別の応答 | ドメインやメインの応答をもとに選ぶ。タイムアウト後の再試行だけではない |

リゾルバは`1.1.1.1`（UDP）、`tcp://1.1.1.1`、`tls://1.1.1.1`（DoT）、`https://cloudflare-dns.com/dns-query`（DoH）の形式で書けます。標準以外のポートはアドレスに含めます。`system`はシステムのDNSを使います。Appleプラットフォームでの動作は後述します。

## ドメイン別の設定、hosts、解決モード {#domain-policies-hosts-and-resolution-modes}

```yaml
hosts:
  printer.home.arpa: 192.168.1.20
dns:
  use-hosts: true
  nameserver-policy:
    '+.home.arpa': 192.168.1.1
```

この内容を既存の構成に統合します。`hosts`は最上位に置き、`nameserver-policy`は既存の`dns`セクションの中に入れます。同じセクションを重ねて作らないでください。LANのアドレスは、実際の機器とリゾルバのアドレスに置き換えます。

`enhanced-mode: fake-ip`はマッピングされたアドレスを返し、`redir-host`は実際の応答を使います。`fake-ip-filter-mode: blacklist`では、一致したドメインに実IPを返します。`whitelist`では、一致したドメインだけにFake-IPを返します。範囲とTTLは、通常は変更不要です。

## SSIDでDNSを選ぶ {#choose-dns-by-ssid}

```yaml
dns:
  x-clash-ssid-nameservers:
    Home: 192.168.1.1
    Office:
      - 10.0.0.53
      - https://dns.example.com/dns-query
```

`Home`につないでいるときは、`192.168.1.1`がドメインを解決します。Wi-Fiを切り替えるとDNSサーバも自動で切り替わり、DNSキャッシュが一度消去されます。この内容を既存の`dns`セクションに統合し、Wi-Fiの名前とDNSサーバはご自身のものに置き換えてください。

- Wi-Fiの名前は全体を書きます。大文字と小文字は区別され、ここではパターンを使えません。名前ごとに少なくとも1つのサーバが必要です。ないと、構成全体を読み込めません。
- `nameserver-policy`にあるドメインは、これまでどおりその設定に従います。それ以外は、`nameserver`と`fallback`の代わりにここのサーバを使います。
- `proxy-server-nameserver`や`direct-nameserver`を設定している場合、プロキシサーバと直接接続のドメインは引き続きそちらで解決されます。直接接続にもここのサーバを使うには、`direct-nameserver-follow-policy`をオンにします。

これはClash独自の項目で、ほかのクライアントでは使えません。対応するプラットフォームとバージョンは、[SSIDで振り分ける](./rules#route-by-ssid)をご覧ください。

## macOSでのEasyTier仮想ネットワークのDNS {#easytier-overlay-dns-on-macos}

Macでは、`easytier://<node-name>`でEasyTier仮想ネットワークのホスト名を解決できます。たとえば、`nameserver-policy`の項目に`easytier://Node`と書きます。名前はEasyTierアウトバウンドの名前と一致させてください。このリゾルバが扱うのは仮想ネットワークのIPv4のAレコードとIPv4のPTR逆引きで、一般的なパブリックDNSとしては使えません。iOS／iPadOS／tvOSのSDKにはEasyTierの実装が含まれません。[EasyTierのDNSとルーティングの例](./outbound/easytier#overlay-dns-and-routing)をご覧ください。

## DNSもルーティングルールに従わせる {#follow-routing-rules-for-dns}

既存のDNSセクションに`respect-rules: true`を追加し、ほかに頼らず接続できる`proxy-server-nameserver`を残しておきます。選ばれたプロキシに先に接続できる必要があります。`prefer-h3`との安易な併用は避けてください。

`cache-algorithm`には`lru`か`arc`を指定できます。`ipv6: false`はAAAAの応答に影響します。Apple TVでは、アプリの「IPスタック」の設定も適用されます。

## プラットフォーム別の動作と対応状況 {#platform-behavior-and-field-status}

接続中、DNSは常に有効です。システムとDHCPの指定では、接続前に取得したリゾルバのアドレスを優先します。使えない項目は除外または補完され、アドレスがすべてなくなったポリシーは「名前が存在しない」というエラーを返すことがあります。`dns.ipv6`の既定値はfalseなので、既定ではアプリにIPv6アドレス（AAAA）は返りません。グローバルの`ipv6`にも左右されます。iPhone、iPad、Macでは構成に書いたとおりに動作し、Apple TVではアプリの「IPスタック」の設定も適用されます。

iPhone、iPad、Apple TVでは、`cache-max-size`を省略するか0にすると、リゾルバごとに最大1024件の応答をキャッシュします。macOSと上流のmihomoでは4096件です。それ以外の値は、書いたとおりに使われます。

DNSのlistenは、TCP／UDPのDNSサービスを追加で開くもので、ふだんの利用では不要です。プロキシの認証、allow-lan、コントローラのシークレットでまとめて保護されるわけではありません。

<ConfigFieldMatrix lang="ja" category="dns" />

参考：[mihomo](https://wiki.metacubex.one/config/dns/)
