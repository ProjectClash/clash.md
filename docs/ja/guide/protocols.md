---
title: Clashが対応するプロキシプロトコル
description: Clashが対応する25種類のプロキシ・ネットワークプロトコルと、DIRECTやREJECTなどの内蔵アウトバウンドの一覧。EasyTierはMacのみ対応。各Appleデバイスでのノードの追加方法も説明します。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/protocols
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/protocols
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Clashはどのプロキシプロトコルに対応していますか？","acceptedAnswer":{"@type":"Answer","text":"Clashは25種類のプロキシ・ネットワークプロトコルと、DIRECT、DNS、REJECT、REMATCHの4つの内蔵アウトバウンドに対応しています。EasyTierが使えるのはMacだけです。iPhone、iPad、Apple TVでは、EasyTierのノードは構成に残りますが、そのノードに通信は流れません。"}},{"@type":"Question","name":"ss://などの共有リンクは、Clashでどう使いますか？","acceptedAnswer":{"@type":"Answer","text":"iPhone、iPad、Macでは、共有リンクまたはBase64のノードリストを、「プロファイルを追加」（＋）› カスタムノードを使う › ファイル › YAMLのテキストを貼り付け（Macでは2番目が「ソースを追加」）に貼り付けると、プロファイルが作成されます。iPhoneとiPadで先にノードの一覧が表示された場合は、いちばん下までスクロールしてノードを作成をタップし、ファイルを選びます。ノードエディタでノードを手動入力することもできます。"}},{"@type":"Question","name":"ほかのアプリの構成を移すには、どうすればよいですか？","acceptedAnswer":{"@type":"Answer","text":"いちばん確実なのは、mihomo形式のYAMLを返すプロファイルURLを使う方法です。sing-boxの構成は、全体を貼り付ければノードを読み込めます。SurgeやQuantumult Xのノードは、プロトコルの設定を見ながらClashに入力し直せます。"}},{"@type":"Question","name":"Clashを使い始めるには、何が必要ですか？","acceptedAnswer":{"@type":"Answer","text":"ご自身で選んだ信頼できるmihomoの構成、またはHTTPSのプロファイルURLを用意して、Clashに追加してください。"}}]}'
---

# Clashが対応するプロキシプロトコル {#supported-proxy-protocols-in-clash}

Clashは**25種類のプロキシ・ネットワークプロトコル**に対応しています。これに`DIRECT`、`DNS`、`REJECT`、`REMATCH`の4つの[内蔵アウトバウンド](/ja/guide/config/outbound/built-in)を加えると、アウトバウンドは全部で29種類です。ノード（個々のプロキシサーバ）をmihomo形式のYAML構成に書いてファイルを追加するか、その構成を返すHTTPSのプロファイルURLを追加します。

[EasyTier](/ja/guide/config/outbound/easytier)が使えるのはMacだけです。iPhone、iPad、Apple TVでは、EasyTierのノードは構成に残りますが、そのノードに通信は流れません。

## プロトコル一覧 {#complete-protocol-list}

- [HTTP](/ja/guide/config/outbound/http) · [SOCKS](/ja/guide/config/outbound/socks5) · [Shadowsocks](/ja/guide/config/outbound/ss) · [ShadowsocksR](/ja/guide/config/outbound/ssr) · [Snell](/ja/guide/config/outbound/snell)
- [VMess](/ja/guide/config/outbound/vmess) · [VLESS](/ja/guide/config/outbound/vless) · [Trojan](/ja/guide/config/outbound/trojan) · [AnyTLS](/ja/guide/config/outbound/anytls) · [NaiveProxy](/ja/guide/config/outbound/naive) · [Mieru](/ja/guide/config/outbound/mieru)
- [Sudoku](/ja/guide/config/outbound/sudoku) · [Hysteria](/ja/guide/config/outbound/hysteria) · [Hysteria2](/ja/guide/config/outbound/hysteria2) · [TUIC](/ja/guide/config/outbound/tuic) · [ShadowQUIC](/ja/guide/config/outbound/shadowquic)
- [GOST Relay](/ja/guide/config/outbound/gost-relay) · [WireGuard](/ja/guide/config/outbound/wireguard) · [Tailscale](/ja/guide/config/outbound/tailscale) · [ZeroTier](/ja/guide/config/outbound/zerotier) · [SSH](/ja/guide/config/outbound/ssh)
- [EasyTier（macOS）](/ja/guide/config/outbound/easytier) · [MASQUE](/ja/guide/config/outbound/masque) · [TrustTunnel](/ja/guide/config/outbound/trusttunnel) · [OpenVPN](/ja/guide/config/outbound/openvpn)

## ノードの追加方法 {#configuration-paths}

有効なmihomo形式のYAMLを返すHTTPSのプロファイルURLは、どのプラットフォームでも使えます。そのほかの方法は、デバイスによって異なります。

- iPhoneとiPad：YAMLファイル、共有シート、クリップボード、プロファイルURLの入ったQRコード、ノードエディタ
- Mac：YAMLファイル、クリップボード、プロファイルURLの入ったQRコード、ノードエディタ
- Apple TV：プロファイルURL（ノードも一緒に追加されます）、またはiPhone、iPad、MacのプロファイルをiCloudから復元

`ss://`、`vmess://`、`naive+https://`などの共有リンクやBase64のノードリストがあれば、iPhone、iPad、Macで**プロファイルを追加（＋）› カスタムノードを使う › ファイル › YAMLのテキストを貼り付け**（Macでは2番目が**ソースを追加**）に貼り付けると、プロファイルが作成されます。iPhoneとiPadで先にノードの一覧が表示された場合は、いちばん下までスクロールして**ノードを作成**をタップし、**ファイル**を選びます。サーバ、ポート、認証情報、プロトコルの設定を、ノードエディタに入力することもできます。

## ほかのアプリからノードを移す {#move-nodes-from-another-app}

Clashの構成はmihomo形式のYAMLです。sing-box（JSON）、Surge、Quantumult Xから移るなら、いちばん確実なのは、mihomo形式のYAMLを返すプロファイルURLを使う方法です。そのURLがない場合、sing-boxなら[構成全体](/ja/guide/compatibility/sing-box#json)を貼り付ければノードを読み込めます。ほかのアプリの場合は、プロトコルの設定を見ながら、ノードを1つずつClashに入力し直してください。

アプリごとのスムーズな移行方法は、[互換性ガイド](/ja/guide/compatibility)をご覧ください。

## 接続する前に {#configuration-essentials}

- サーバと認証情報は、ご自身で選んだ信頼できるものを使う。
- TLS、トランスポート、難読化、UDP、認証のオプションを、サーバ側に合わせる。
- トランスポートとUDPモードは、そのプロトコルが対応しているものを選ぶ。
- 保存したらレイテンシをテストし、それから実際に接続してみる。

## よくある質問 {#frequently-asked-questions}

### iPhoneやApple TVでEasyTierは使えますか？ {#can-i-use-easytier-on-iphone-or-apple-tv}

いいえ。EasyTierが使えるのはMacだけです。iPhone、iPad、Apple TVでは、EasyTierのノードは構成に残りますが、そのノードに通信は流れません。Macでの使い方は、[EasyTierガイド](/ja/guide/config/outbound/easytier)をご覧ください。

### ClashはShadowsocksRに対応していますか？ {#does-clash-support-shadowsocksr}

はい。`ssr://`リンクを貼り付けるだけで追加できます。mihomo形式のYAML、そのYAMLを返すプロファイルURL、ノードエディタへの入力でも追加できます。

### ClashはWireGuard、OpenVPN、Tailscaleに対応していますか？ {#does-clash-support-wireguard-openvpn-and-tailscale}

はい、3つとも対応しています。アドレス、ルート、認証情報などの必須フィールドを正しく入力してください。実際に接続できるかどうかは、サーバ、ネットワーク、お使いのAppleデバイスによっても変わります。

### ClashはHysteria2、TUIC、AnyTLSに対応していますか？ {#does-clash-support-hysteria2-tuic-and-anytls}

はい。どれも、mihomo形式のYAML、そのYAMLを返すプロファイルURL、またはノードの手動入力で追加できます。

### ClashはNaiveProxyに対応していますか？ {#naiveproxy}

はい、バージョン1.0.22から対応しています。`naive+https://`または`naive+quic://`のリンクを貼り付けるか、sing-boxの構成を読み込むか、ノードを手動で入力してください。詳しくは[NaiveProxy](/ja/guide/config/outbound/naive)をご覧ください。

### Surge用に設定したSnellサーバにClashから接続できますか？ {#does-clash-support-snell-for-surge-servers}

はい。Snell v6にも対応しています。ClashにSnellサーバを追加し、Surgeのプロキシグループとルールを、mihomo形式のYAMLで作り直してください。
