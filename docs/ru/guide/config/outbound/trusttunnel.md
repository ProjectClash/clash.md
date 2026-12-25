---
title: TrustTunnel
---

# TrustTunnel {#trusttunnel}

Начните с учетных данных и имени хоста из сертификата. QUIC и параметры повторного использования соединений меняйте, только если это поддерживает сервер.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: trusttunnel
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    sni: proxy.example.com
    udp: true
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `username` / `password` | Учетные данные сервера. |
| `sni` | Имя сервера для TLS. |
| `quic` | true включает QUIC; по умолчанию false. Сервер должен это поддерживать. |
| `health-check` | Включает проверку доступности на уровне протокола. |
| `max-connections` / `min-streams` / `max-streams` | Лимиты повторного использования соединений; max-streams нельзя сочетать с двумя другими. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/trusttunnel/).
