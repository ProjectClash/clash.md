---
title: トランスポート
---

# トランスポート {#transports}

トランスポートのオプションは、ノードの中でtypeと並べて書きます。使えるトランスポートはプロキシのプロトコルによって違います。WebSocketのサービスに対して、手元の設定だけをgRPCに変えてもつながりません。

| プロトコル | このリファレンスで扱うトランスポートの値 |
| --- | --- |
| VMess | tcp、ws、http、h2、grpc、mkcp、mekya |
| VLESS | tcp、ws、http、h2、grpc、xhttp |
| Trojan | tcp、ws、grpc |

以下はノードに加える部分だけの例で、完全な構成ではありません。ノードのサーバとポート、認証、TLSの設定は残し、トランスポートを1つ選んでください。

## WebSocket {#websocket}

```yaml
network: ws
ws-opts:
  path: /proxy
  headers:
    Host: cdn.example.com
```

pathはサーバに合わせます。HostはHTTPヘッダーで、TLSのSNIとは別のものです。max-early-dataとearly-data-header-nameは、サーバが対応している場合だけ加えます。v2ray-http-upgradeを指定するとHTTP Upgradeになり、通常のWebSocketとは互換性がありません。

## gRPC {#grpc}

```yaml
network: grpc
grpc-opts:
  grpc-service-name: proxy-service
```

サービス名は一致している必要があります。grpc-user-agentでクライアントの識別子を設定します。接続数とストリーム数の上限は、はっきりした必要がある場合だけ調整してください。

## HTTPとHTTP/2 {#http-and-http-2}

```yaml
network: http
http-opts:
  method: GET
  path: [/proxy]
  headers:
    Host: [proxy.example.com]
```

```yaml
network: h2
h2-opts:
  host: [proxy.example.com]
  path: /proxy
```

2つは構造が違います。HTTPでは、pathとヘッダーの値がリストです。h2では、hostがリスト、pathが文字列です。

## VLESSのXHTTP {#xhttp-for-vless}

```yaml
network: xhttp
alpn: [h2]
xhttp-opts:
  host: proxy.example.com
  path: /proxy
  mode: stream-one
```

stream-one、stream-up、packet-upのうち、サービスに合うものを選びます。ALPNはサーバのHTTPバージョンに合わせる必要があります。サービスからヘッダー、パディング、再利用のオプションを渡された場合は、xhttp-optsの下に残してください。

## VMessのmKCPとMekya {#mkcp-and-mekya-for-vmess}

```yaml
network: mkcp
mkcp-opts:
  mtu: 1350
  tti: 50
  uplink-capacity: 5
  downlink-capacity: 20
  congestion: false
```

mKCPのmtuの単位はバイト、ttiの単位はミリ秒です。seedとheaderはサービスに合わせます。

```yaml
network: mekya
mekya-opts:
  url: https://proxy.example.com/mekya
  max-write-delay: 80
  max-request-size: 96000
  polling-interval-initial: 200
  h2-pool-size: 8
```

Mekyaでは、サービスから渡されたHTTP URLを使います。内側のKCPのオプションはmekya-opts.kcpの下に書きます。関係のないトランスポートのオプションは、ノードから削除してください。

参考：[mihomo](https://wiki.metacubex.one/config/proxies/transport/)。
