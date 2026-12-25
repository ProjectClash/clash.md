---
title: SOCKS5
---

# SOCKS5 {#socks5}

Пишите `type: socks5`, а не `socks`. Если сервер работает без аутентификации, удалите оба поля с учетными данными.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: socks5
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    udp: true
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `username` / `password` | Учетные данные, если сервер требует аутентификацию. |
| `udp` | Включайте пересылку UDP, только если сервер поддерживает UDP ASSOCIATE. |
| `tls` | Включайте только для SOCKS5 поверх TLS. Имя для TLS берется из server; поля sni у этого типа нет. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/socks/).
