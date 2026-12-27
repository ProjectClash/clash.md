---
title: アウトバウンドプロキシ
---

# アウトバウンドプロキシ {#outbound-proxies}

proxiesリストでノードを定義します。各項目にプロトコルとサーバの情報を書き、グループやルールから名前で参照します。

## 構成の全体例 {#complete-configuration}

DNS、Trojanノード、選択用のグループ、ルーティングルールをそろえた構成です。読み込む前に、接続先とパスワードを置き換えてください。例のアドレスと認証情報では接続できません。

```yaml
mode: rule
log-level: info
dns:
  enable: true
  enhanced-mode: fake-ip
  nameserver:
    - https://1.1.1.1/dns-query
proxies:
  - name: Node
    type: trojan
    server: proxy.example.com
    port: 443
    password: YOUR_PASSWORD
    sni: proxy.example.com
    udp: true
proxy-groups:
  - name: Proxy
    type: select
    proxies: [Node, DIRECT]
rules:
  - MATCH,Proxy
```

読み込んで接続したら、ProxyグループでNodeを選びます。ノードを増やすときは、同じproxiesリストに追加し、その名前をグループにも加えます。最上位のproxiesキーを重ねて作らないでください。

## プロトコル別の設定 {#configure-by-protocol}

各プロトコルのページに、ノードの例とフィールドの説明があります。例ではどれもNodeという名前を使っているので、組み合わせるときは重ならない名前に変えてください。

Clashは25種類のプロトコルに対応しています。EasyTierを使えるのはMacだけです。iPhone、iPad、Apple TVでは、EasyTierノードは残りますが、接続は拒否されます。

| プロトコル | YAMLの`type` |
| --- | --- |
| [HTTP / HTTPS](./outbound/http) | `http` |
| [SOCKS5](./outbound/socks5) | `socks5` |
| [Shadowsocks](./outbound/ss) | `ss` |
| [ShadowsocksR](./outbound/ssr) | `ssr` |
| [Snell](./outbound/snell) | `snell` |
| [VMess](./outbound/vmess) | `vmess` |
| [VLESS](./outbound/vless) | `vless` |
| [Trojan](./outbound/trojan) | `trojan` |
| [AnyTLS](./outbound/anytls) | `anytls` |
| [NaiveProxy](./outbound/naive) | `naive` |
| [Mieru](./outbound/mieru) | `mieru` |
| [Sudoku](./outbound/sudoku) | `sudoku` |
| [Hysteria](./outbound/hysteria) | `hysteria` |
| [Hysteria2](./outbound/hysteria2) | `hysteria2` |
| [TUIC](./outbound/tuic) | `tuic` |
| [ShadowQUIC](./outbound/shadowquic) | `shadowquic` |
| [GOST Relay](./outbound/gost-relay) | `gost-relay` |
| [WireGuard](./outbound/wireguard) | `wireguard` |
| [Tailscale](./outbound/tailscale) | `tailscale` |
| [ZeroTier](./outbound/zerotier) | `zerotier` |
| [EasyTier（macOS）](./outbound/easytier) | `easytier` |
| [SSH](./outbound/ssh) | `ssh` |
| [MASQUE](./outbound/masque) | `masque` |
| [TrustTunnel](./outbound/trusttunnel) | `trusttunnel` |
| [OpenVPN](./outbound/openvpn) | `openvpn` |

## 共通フィールド {#common-fields}

| フィールド | 使い方 |
| --- | --- |
| `name` | 重複しないノード名。グループとルールからは同じ表記で参照 |
| `type` | 上の表にある小文字の値。表示用の名前ではない |
| `server` / `port` | リモートの接続先。Tailscale、ZeroTier、EasyTierはそれぞれのネットワークの設定を使い、ピアが複数のWireGuardは別の書き方になる |
| `udp` | 対応するプロトコルでUDPを有効にする。HTTPとSSHは有効にしてもUDPに対応せず、NaiveProxyでは`udp-over-tcp`も必要 |
| `ip-version` | 解決したノードのアドレスの使い方。dual、ipv4、ipv6、ipv4-prefer、ipv6-preferのいずれか |
| `dialer-proxy` | このノードへの接続に使うノードまたはグループ。[プロキシチェーン](./outbound/dialer-proxy)を参照 |
| `tfo` / `mptcp` | TCP Fast OpenまたはマルチパスTCPの使用を求める。使えるかどうかはシステムと接続先の対応による |
| `smux` | sing-muxに対応するサービスでだけ設定。通常は無効のまま |

認証、TLS、トランスポートのオプションはプロトコルごとに異なります。ノードの`interface-name`は書いたとおりに動作しますが、通常は不要です。インターフェース名を間違えると、そのノードには接続できません。Appleデバイスでは、トップレベルの`interface-name`は効果がなく、`routing-mark`はどこに書いても効果がありません。

## TLS、トランスポート、多重化 {#tls-transports-and-multiplexing}

- [TLSと証明書](./outbound/tls)：SNI、servername、証明書の検証、REALITY、ECH。
- [トランスポート](./outbound/transport)：WebSocket、gRPC、HTTP/2、XHTTPなどの設定例。
- [プロキシチェーン](./outbound/dialer-proxy)：あるノードに別のノードを経由して接続する方法。
- [組み込みのアウトバウンド](./outbound/built-in)：DIRECT、DNS、REJECT、rematch。

sing-muxに対応するサービスでは、次の内容をノードに追加します。プロトコルはサービスに合わせてください。

```yaml
smux:
  enabled: true
  protocol: h2mux
  max-connections: 4
  min-streams: 4
```

protocolにはh2mux、smux、yamuxを指定できます。max-streamsは、max-connections／min-streamsの代わりに使うものです。両方を設定しないでください。paddingは必要な場合だけ有効にします。only-tcp: trueにすると、UDPはこの多重化の対象外になります。

## 設定後の確認 {#check-after-configuring}

ノードに接続できること、グループでそのノードが選ばれていること、ルールが正しいグループを参照していることを確認します。TLSのエラーなら証明書の名前、タイムアウトなら接続先とトランスポート、UDPの失敗ならノードと途中のアウトバウンドの対応状況を確認してください。

[プロキシプロバイダ](./proxy-providers)がノードを読み込み、[グループ](./proxy-groups)がアウトバウンドを選び、[ルール](./rules)がどの接続で使うかを決めます。

<ConfigFieldMatrix lang="ja" category="proxies" />

参考：[mihomo](https://wiki.metacubex.one/config/proxies/)
