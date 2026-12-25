---
title: ZeroTier
---

# ZeroTier {#zerotier}

networkを実際のZeroTierのネットワークIDに置き換え、コントローラでこのクライアントを承認します。到達できる宛先は、ネットワークの経路で決まります。参加しただけでは、インターネットへの出口は使えません。保存された識別情報が消えると、もう一度承認が必要になることがあります。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: zerotier
    network: "0123456789abcdef"
    udp: true
```

UDPが必要な場合は、`udp: true`を明示したままにしてください。このリファレンスのバージョンでは、省略するとUDPは無効のままです。

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `network` | 16進数16桁のネットワークIDです。文字列のまま扱われるように引用符で囲みます。 |
| `state-dir` | ノードの識別情報を保存するディレクトリです。任意です。 |
| `identity-secret` | 秘密鍵を含む識別情報の全体を、ファイルのパスではなく内容で指定します。任意です。識別情報の検証に通る内容でなければなりません。省略すると、`state-dir`で管理されている識別情報を引き続き使います。同時に動かす2つのノードで、同じ識別情報を使い回さないでください。 |
| `planet` | 必要な場合に指定する、アプリから読み取れるプライベートなPlanetファイルのパスです。 |
| `mtu` / `physical-mtu` | トンネルのMTUと、物理ネットワークのUDPペイロードのMTUです。通常は既定のままにします。 |
| `remote-dns-resolve` / `dns` | リモートでの名前解決が必要な場合に、仮想ネットワーク経由で到達できるDNSを使います。 |
| `ip-stack` | このノードの中で使うネットワークスタックです。iOS／iPadOS版1.0.14、macOS版1.0.16、tvOS版1.0.17以降のClashでは、ネットワークスタックは1種類だけです。`mode`を`auto`、`gvisor`、`mips`のどれにしても通常どおり接続でき、そのスタックで動作します。この設定に効果がないことはアプリに表示されます。`congestion-controller`では、TCPの輻輳制御をcubic（既定）、reno、bbrから選びます。bbr3はbbrとして動作します。 |

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/zerotier/)

`identity-secret`フィールドは、[Clash Coreスナップショット7ea70d1](https://github.com/ProjectClash/Clash)と照合しました。
