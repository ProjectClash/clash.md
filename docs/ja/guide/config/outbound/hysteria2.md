---
title: Hysteria2
---

# Hysteria2 {#hysteria2}

認証のパスワードと難読化のパスワードは別のものです。通常の構成では、QUICの受信ウィンドウを手動で調整する必要はありません。まずサーバのアドレスとポート、認証、UDPの疎通を確認してください。

## ノードの例 {#node-example}

このノードを構成のproxiesリストに加えます。例のアドレス、識別情報、認証情報は実際の値に置き換えてください。Nodeの名前を変える場合は、プロキシグループ側の参照も合わせて変更します。

```yaml
proxies:
  - name: Node
    type: hysteria2
    server: proxy.example.com
    port: 443
    password: YOUR_PASSWORD
    sni: proxy.example.com
```

## プロトコルのフィールド {#protocol-fields}

| フィールド | 設定方法 |
| --- | --- |
| `password` | サーバの認証パスワードです。 |
| `ports` / `hop-interval` | ポートホッピングは、サーバが開いているポートだけを対象に有効にします（例：ports: "443,8443"）。間隔の単位は秒です。 |
| `up` / `down` | 必要な場合に、帯域幅に基づくレート制御を設定します（例："20 Mbps"）。実際に近い帯域幅を指定します。 |
| `obfs` / `obfs-password` | サーバで有効な場合だけ、salamanderまたはgeckoとそのパスワードを設定します。 |
| `sni` / `alpn` | TLS名とアプリケーションプロトコルのネゴシエーションをサービスに合わせます。 |

`ports`のポートは65535までです。バージョン1.0.23から、`20000-70000`のように超えた値があると、構成全体を読み込めません。そのノードが[プロキシプロバイダ](../proxy-providers)にある場合は、プロバイダのノードが1つも読み込まれません。

[プロキシグループとルール](../proxies#complete-configuration) · [共通フィールド](../proxies#common-fields) · [TLS](./tls) · [トランスポート](./transport)

参考：[mihomo](https://wiki.metacubex.one/config/proxies/hysteria2/)
