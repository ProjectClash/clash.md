---
title: Транспорты
---

# Транспорты {#transports}

Параметры транспорта указываются внутри узла, рядом с type. Какие транспорты доступны, зависит от протокола прокси; если сервис работает по WebSocket, замена на gRPC только у себя не поможет.

| Протокол | Значения транспорта в этом справочнике |
| --- | --- |
| VMess | tcp, ws, http, h2, grpc, mkcp, mekya |
| VLESS | tcp, ws, http, h2, grpc, xhttp |
| Trojan | tcp, ws, grpc |

Это фрагменты, которые нужно добавить в узел, а не готовые конфигурации. Адрес сервера, аутентификацию и настройки TLS узла оставьте; выберите один транспорт.

## WebSocket {#websocket}

```yaml
network: ws
ws-opts:
  path: /proxy
  headers:
    Host: cdn.example.com
```

Путь должен совпадать с сервером. Host — это заголовок HTTP, а не TLS SNI. max-early-data и early-data-header-name добавляйте, только если их поддерживает сервер. v2ray-http-upgrade включает HTTP Upgrade; с обычным WebSocket он не взаимозаменяем.

## gRPC {#grpc}

```yaml
network: grpc
grpc-opts:
  grpc-service-name: proxy-service
```

Имя службы должно совпадать. grpc-user-agent задает идентификатор клиента. Лимиты соединений и потоков меняйте, только если это действительно нужно.

## HTTP и HTTP/2 {#http-and-http-2}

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

Структура разная: в HTTP пути и значения заголовков — списки; в h2 host — список, а path — строка.

## XHTTP для VLESS {#xhttp-for-vless}

```yaml
network: xhttp
alpn: [h2]
xhttp-opts:
  host: proxy.example.com
  path: /proxy
  mode: stream-one
```

stream-one, stream-up или packet-up должен совпадать с сервисом, а ALPN — с версией HTTP на сервере. Если сервис выдал заголовки, заполнение и параметры повторного использования, оставьте их в xhttp-opts.

## mKCP и Mekya для VMess {#mkcp-and-mekya-for-vmess}

```yaml
network: mkcp
mkcp-opts:
  mtu: 1350
  tti: 50
  uplink-capacity: 5
  downlink-capacity: 20
  congestion: false
```

В mKCP mtu указывается в байтах, а tti — в миллисекундах. seed и header должны совпадать с сервисом.

```yaml
network: mekya
mekya-opts:
  url: https://proxy.example.com/mekya
  max-write-delay: 80
  max-request-size: 96000
  polling-interval-initial: 200
  h2-pool-size: 8
```

Mekya работает по выданному HTTP URL; вложенные параметры KCP указываются в mekya-opts.kcp. Параметры других транспортов из узла удалите.

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/transport/).
