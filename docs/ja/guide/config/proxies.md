---
title: アウトバウンドプロキシ
---

# アウトバウンドプロキシ

proxiesの一覧がノードを定義します。各項目がプロトコルとサーバのパラメータを持ち、
グループやルールから名前で参照されます。

## 構成の全体 {#complete-configuration}

次の構造には、DNS、Trojanのノード、選択用のグループ、振り分けのルールがすべて入って
います。取り込む前に接続先とパスワードを置き換えてください。例のアドレスと認証情報では
接続できません。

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

取り込んで接続したら、ProxyグループでNodeを選びます。ノードを増やすときは、同じproxiesの
一覧に追記し、その名前をグループに加えます。最上位のproxiesキーを重複して作らないで
ください。

## プロトコルごとの設定

各プロトコルのページには、ノードの例と項目の説明があります。例ではどれも名前がNodeなの
で、組み合わせるときは重複しない名前にしてください。

Clashは24種のプロトコルに対応しています。EasyTierはMacでのみ動作し、iPhone、iPad、
Apple TVではEasyTierノードは保持されますが、その経路の接続は拒否されます。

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

## 共通の項目 {#common-fields}

| 項目 | 使い方 |
| --- | --- |
| `name` | ノードの一意な名前。グループとルールがこの名前で正確に参照します |
| `type` | 上の表にある小文字の値。表示名ではありません |
| `server` / `port` | 接続先。Tailscale、ZeroTier、EasyTierはネットワーク固有の設定を使い、複数ピアのWireGuardは別の構造になります |
| `udp` | 対応していればUDPを有効にする。HTTPとSSHはこの項目ではUDPに対応しません |
| `ip-version` | 解決したノードのアドレスに使うdual、ipv4、ipv6、ipv4-prefer、ipv6-prefer |
| `dialer-proxy` | このノードへの接続に使うノードかグループ。[チェーン接続](./outbound/dialer-proxy)を参照 |
| `tfo` / `mptcp` | TCP Fast OpenやマルチパスTCPを要求する。システムと接続の対応によります |
| `smux` | sing-muxに対応したサービス向けにだけ設定する。通常は無効のまま |

認証、TLS、トランスポートのオプションはプロトコルごとに異なります。Apple版は物理的な
出口を自動で扱うため、ノードのinterface-nameやrouting-markは適用されません。

## TLS、トランスポート、多重化

- [TLSと証明書](./outbound/tls)：SNI、servername、検証、REALITY、ECH。
- [トランスポート](./outbound/transport)：WebSocket、gRPC、HTTP/2、XHTTPなどの断片。
- [チェーン接続](./outbound/dialer-proxy)：あるノードを別のノード経由で接続する。
- [組み込み](./outbound/built-in)：DIRECT、DNS、REJECT、rematch。

sing-muxに対応したサービスでは、対応するプロトコルとあわせて、ノードに次の断片を
追加します。

```yaml
smux:
  enabled: true
  protocol: h2mux
  max-connections: 4
  min-streams: 4
```

protocolはh2mux、smux、yamuxを受け付けます。max-streamsはmax-connections /
min-streamsの代わりになるもので、両方の方式を同時に設定しないでください。paddingは
必要なときだけ有効にします。only-tcp: trueにすると、UDPはこの多重化の層を通りません。

## 設定後の確認

ノードが接続でき、グループがそれを選び、ルールが正しいグループを参照しているかを
確かめてください。TLSのエラーなら証明書の名前を、タイムアウトなら接続先とトランスポート
を、UDPの失敗ならノードと途中のアウトバウンドの対応を確かめます。

[プロバイダ](./proxy-providers)がノードを読み込み、[グループ](./proxy-groups)が
アウトバウンドを選び、[ルール](./rules)がどの接続でそれを使うかを決めます。

<ConfigFieldMatrix lang="ja" category="proxies" />

参考：[mihomo](https://wiki.metacubex.one/config/proxies/)。
