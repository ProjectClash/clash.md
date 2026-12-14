---
title: トランスポート
---

# トランスポート

トランスポートのオプションは、ノードのtypeの隣に置きます。使えるトランスポートはプロキシの
プロトコルによって変わります。WebSocketのサービスを手元でgRPCに変えても動くようには
なりません。

| プロトコル | このリファレンスで使えるトランスポート |
| --- | --- |
| VMess | tcp, ws, http, h2, grpc, mkcp, mekya |
| VLESS | tcp, ws, http, h2, grpc, xhttp |
| Trojan | tcp, ws, grpc |

これらはノードに統合する断片で、完全な構成ではありません。その接続先、認証、TLSの設定は
残し、トランスポートを1つ選んでください。

## WebSocket

```yaml
network: ws
ws-opts:
  path: /proxy
  headers:
    Host: cdn.example.com
```

パスはサーバに合わせてください。HostはHTTPのヘッダーで、TLSのSNIとは別です。
max-early-dataとearly-data-header-nameは、サーバが対応しているときだけ追加します。
v2ray-http-upgradeはHTTP Upgradeを選ぶもので、通常のWebSocketとは置き換えられません。

## gRPC

```yaml
network: grpc
grpc-opts:
  grpc-service-name: proxy-service
```

サービス名は一致させる必要があります。grpc-user-agentはクライアントの識別子を設定します。
接続とストリームの上限は、明確な必要があるときだけ調整してください。

## HTTPとHTTP/2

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

構造が違う点に注意してください。HTTPはパスもヘッダーの値も一覧で、h2はhostが一覧でpathが
文字列です。

## VLESSのXHTTP

```yaml
network: xhttp
alpn: [h2]
xhttp-opts:
  host: proxy.example.com
  path: /proxy
  mode: stream-one
```

stream-one、stream-up、packet-upをサービスに合わせます。ALPNはサーバのHTTPのバージョンと
一致している必要があります。サービスが指定するヘッダー、パディング、再利用の
オプションは、xhttp-optsの下に残してください。

## VMessのmKCPとMekya

```yaml
network: mkcp
mkcp-opts:
  mtu: 1350
  tti: 50
  uplink-capacity: 5
  downlink-capacity: 20
  congestion: false
```

mKCPのmtuはバイト、ttiはミリ秒です。seedとheaderはサービスに合わせてください。

```yaml
network: mekya
mekya-opts:
  url: https://proxy.example.com/mekya
  max-write-delay: 80
  max-request-size: 96000
  polling-interval-initial: 200
  h2-pool-size: 8
```

Mekyaは指定されたHTTPのURLを使います。入れ子になるKCPのオプションは
mekya-opts.kcpの下に置きます。関係のないトランスポートのオプションはノードから外して
ください。

参考：[mihomo](https://wiki.metacubex.one/config/proxies/transport/)。
