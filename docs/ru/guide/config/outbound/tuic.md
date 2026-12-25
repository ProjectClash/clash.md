---
title: TUIC
---

# TUIC {#tuic}

В примере TUIC v5. Для v4 удалите uuid и password и укажите `token: YOUR_TOKEN`. Не оставляйте оба способа аутентификации сразу.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: tuic
    server: proxy.example.com
    port: 443
    uuid: 00000000-0000-4000-8000-000000000001
    password: YOUR_PASSWORD
    sni: proxy.example.com
    alpn: [h3]
    udp-relay-mode: native
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `uuid` / `password` | Учетные данные TUIC v5; token при этом не указывайте. |
| `token` | Аутентификация TUIC v4; uuid и password удалите. |
| `udp-relay-mode` | native или quic, в зависимости от сервиса и сети. |
| `congestion-controller` | cubic, new_reno, bbr или bbr_meta_v1; если не указано, new_reno. |
| `heartbeat-interval` / `request-timeout` | Интервал heartbeat и тайм-аут запроса, в миллисекундах. |
| `reduce-rtt` / `disable-sni` | reduce-rtt управляет ранним рукопожатием. disable-sni отключает и обычную проверку TLS; как правило, оставляйте false. |
| `ip` | IP-адрес, к которому узел подключается на самом деле; именем для TLS остается `server`. |
| `udp-over-stream` | Передает UDP внутри потоков. Это расширение сервера mihomo, официальные серверы TUIC его не поддерживают; включайте, только если оно включено на сервере. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/tuic/).
