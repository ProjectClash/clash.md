---
title: ShadowQUIC
---

# ShadowQUIC {#shadowquic}

В ShadowQUIC уже есть аутентификация JLS, отдельный jls-opts не нужен. Начните со стандартных окон и числа потоков и проверьте подключение с выключенным 0-RTT.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: shadowquic
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    sni: proxy.example.com
    alpn: [h3]
    zero-rtt: false
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `username` / `password` | Учетные данные ShadowQUIC. |
| `quic-versions` | Список версий QUIC, v1 или v2, как на сервере. |
| `udp-over-stream` | Передавать ли UDP внутри потоков; по умолчанию false. |
| `zero-rtt` | Включает отправку ранних данных; в примере выключено. |
| `keep-alive-interval` | Интервал keepalive в миллисекундах. |
| `congestion-controller` | cubic, new_reno, bbr или bbr_meta_v1; если не указано, new_reno. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/shadowquic/).
