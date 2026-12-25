---
title: VLESS
---

# VLESS {#vless}

В этом примере обычный VLESS поверх TLS. Открытый ключ REALITY — это не отпечаток сертификата; полный пример см. в разделе [TLS и REALITY](./tls). Не сочетайте взаимоисключающие обертки TLS.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: vless
    server: proxy.example.com
    port: 443
    uuid: 00000000-0000-4000-8000-000000000001
    tls: true
    servername: proxy.example.com
    network: tcp
    udp: true
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `uuid` | UUID, выданный сервером. |
| `flow` | Указывайте xtls-rprx-vision, только если на сервере включен Vision. |
| `tls` / `servername` | Включение TLS и имя; в VLESS это servername. |
| `reality-opts` | Для REALITY нужны public-key и short-id сервера и подходящий servername. |
| `network` | tcp, ws, http, h2, grpc или xhttp и его параметры, как на сервере. |
| `packet-encoding` / `encryption` | Кодирование UDP и настройки VLESS Encryption, выданные сервером; если не используются, не указывайте. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/vless/).
