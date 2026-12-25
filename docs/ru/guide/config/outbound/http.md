---
title: HTTP / HTTPS
---

# HTTP / HTTPS {#http-https}

Прокси HTTP CONNECT. В примере включен HTTPS; для обычного HTTP уберите настройки TLS. Этот тип передает TCP; если добавить `udp: true`, поддержка UDP не появится.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: http
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    tls: true
    sni: proxy.example.com
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `username` / `password` | Учетные данные сервера; не указывайте, если сервер работает без аутентификации. |
| `tls` | true — для прокси HTTPS; для обычного HTTP не указывайте или задайте false. Порт сервера должен соответствовать. |
| `sni` | Имя сервера для TLS, обычно имя хоста из сертификата. |
| `headers` | Свои заголовки HTTP-запроса в виде пар «ключ — значение». |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/http/).
