---
title: Clashが対応する代理プロトコル
description: Clashが対応する24種のプロキシとネットワークのプロトコル、DIRECTやREJECTなどの組み込みアウトバウンド。EasyTierはMacのみ。各Appleデバイスでのノードの追加方法もまとめます。
head:
  - - link
    - rel: canonical
      href: https://clash.md/ja/guide/protocols
  - - link
    - rel: alternate
      hreflang: en-US
      href: https://clash.md/guide/protocols
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/protocols
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Clashはどの代理プロトコルに対応していますか？","acceptedAnswer":{"@type":"Answer","text":"Clashは24種のプロキシとネットワークのプロトコルに対応し、さらにDIRECT、DNS、REJECT、REMATCHの4つの組み込みアウトバウンドがあります。EasyTierはMacでのみ動作し、iPhone、iPad、Apple TVでは構成にあるEasyTierノードは保持されますが、その経路で通信することはありません。"}},{"@type":"Question","name":"ss://などの共有リンクはClashでどう使いますか？","acceptedAnswer":{"@type":"Answer","text":"単一サーバの共有リンクやBase64のノード一覧は、まずmihomo YAMLに変換してください。iPhone、iPad、Macでは、サーバ、ポート、認証情報、プロトコルの設定をノードエディタに入力する方法もあります。"}},{"@type":"Question","name":"ほかのアプリの構成はどう移しますか？","acceptedAnswer":{"@type":"Answer","text":"mihomo YAMLを返すプロファイルURLを使うのが最も確実です。sing-box、Surge、Quantumult Xのノードも、プロトコルの設定どおりにClashへ入れ直せます。"}},{"@type":"Question","name":"Clashを使い始めるには何が必要ですか？","acceptedAnswer":{"@type":"Answer","text":"自分で選んで信頼できるmihomoの構成かHTTPSのプロファイルURLを用意し、Clashに追加してください。"}}]}'
---

# Clashが対応する代理プロトコル

Clashは**24種のプロキシとネットワークのプロトコル**に対応し、さらに`DIRECT`、`DNS`、
`REJECT`、`REMATCH`の4つの[組み込みアウトバウンド](/ja/guide/config/outbound/built-in)を
合わせて、28種のアウトバウンドを扱えます。ノード（個々のプロキシサーバ）はmihomo YAML
の構成に書いてファイルを追加するか、そのYAMLを返すHTTPSのプロファイルURLを追加します。

[EasyTier](/ja/guide/config/outbound/easytier)はMacでのみ動作します。iPhone、iPad、
Apple TVでは、構成にあるEasyTierノードは保持されますが、その経路で通信することは
ありません。

## プロトコルの一覧

- [HTTP](/ja/guide/config/outbound/http) · [SOCKS](/ja/guide/config/outbound/socks5) · [Shadowsocks](/ja/guide/config/outbound/ss) · [ShadowsocksR](/ja/guide/config/outbound/ssr) · [Snell](/ja/guide/config/outbound/snell)
- [VMess](/ja/guide/config/outbound/vmess) · [VLESS](/ja/guide/config/outbound/vless) · [Trojan](/ja/guide/config/outbound/trojan) · [AnyTLS](/ja/guide/config/outbound/anytls) · [Mieru](/ja/guide/config/outbound/mieru)
- [Sudoku](/ja/guide/config/outbound/sudoku) · [Hysteria](/ja/guide/config/outbound/hysteria) · [Hysteria2](/ja/guide/config/outbound/hysteria2) · [TUIC](/ja/guide/config/outbound/tuic) · [ShadowQUIC](/ja/guide/config/outbound/shadowquic)
- [GOST Relay](/ja/guide/config/outbound/gost-relay) · [WireGuard](/ja/guide/config/outbound/wireguard) · [Tailscale](/ja/guide/config/outbound/tailscale) · [ZeroTier](/ja/guide/config/outbound/zerotier) · [SSH](/ja/guide/config/outbound/ssh)
- [EasyTier（macOS）](/ja/guide/config/outbound/easytier) · [MASQUE](/ja/guide/config/outbound/masque) · [TrustTunnel](/ja/guide/config/outbound/trusttunnel) · [OpenVPN](/ja/guide/config/outbound/openvpn)

## ノードの追加方法 {#configuration-paths}

3つのプラットフォームはいずれも、正しいmihomo YAMLを返すHTTPSのプロファイルURLを
受け付けます。それ以外はデバイスによって変わります。

- iPhoneとiPad：YAMLファイル、共有シート、クリップボード、プロファイルURLを含む
  QRコード、ノードエディタ
- Mac：YAMLファイル、クリップボード、ノードエディタ
- Apple TV：プロファイルURL（ノードも一緒に取り込まれます）

`ss://`、`ssr://`、`vmess://`のような単一サーバの共有リンクや、Base64のノード一覧が
ある場合は、まずmihomo YAMLに変換してください。iPhone、iPad、Macでは、サーバ、ポート、
認証情報、プロトコルの設定をノードエディタに入力する方法もあります。

## ほかのアプリからノードを移す

Clashが読むのはmihomo YAMLです。sing-box（JSON）、Surge、Quantumult Xから来る場合は、
mihomo YAMLを返すプロファイルURLが最も確実です。そのようなURLがない場合は、各ノードを
プロトコルの設定どおりにClashへ入れ直してください。

各アプリからの移行手順は[互換性ガイド](/ja/guide/compatibility)にまとめています。

## 接続する前に {#configuration-essentials}

- 自分で選んで信頼できるサーバと認証情報を使ってください。
- TLS、トランスポート、難読化、UDP、認証のオプションをサーバに合わせてください。
- そのプロトコルが対応するトランスポートとUDPモードを選んでください。
- 保存したらレイテンシテストを実行し、実際の接続も試してください。

## よくある質問

### iPhoneやApple TVでEasyTierは使えますか？

いいえ。EasyTierはMacでのみ動作します。iPhone、iPad、Apple TVでは、構成にある
EasyTierノードは保持されますが、その経路で通信することはありません。Macでは
[EasyTierのガイド](/ja/guide/config/outbound/easytier)に従ってください。

### ClashはShadowsocksRに対応していますか？

はい。mihomo YAMLか、mihomo YAMLを返すプロファイルURLで追加するか、`ssr://`リンクの
設定をノードエディタに入力してください。

### ClashはWireGuard、OpenVPN、Tailscaleに対応していますか？

はい、3つとも対応しています。アドレス、ルート、認証情報などの必須項目を正しく入力して
ください。実際に接続できるかは、サーバ、ネットワーク、使っているAppleデバイスによって
変わります。

### ClashはHysteria2、TUIC、AnyTLSに対応していますか？

はい。mihomo YAMLか、mihomo YAMLを返すプロファイルURLで追加するか、ノードを手入力して
ください。

### Surge用に設定したSnellサーバにClashは接続できますか？ {#does-clash-support-snell-for-surge-servers}

はい。Snell v6も含みます。SnellサーバをClashに追加し、Surgeのプロキシグループとルールを
mihomo YAMLで作り直してください。
