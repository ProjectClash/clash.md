---
title: Trojan
---

# Trojan {#trojan}

Trojan всегда работает через TLS, отдельно указывать `tls: true` не нужно. При ошибках сертификата проверьте SNI, время на устройстве и сертификат сервера.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: trojan
    server: proxy.example.com
    port: 443
    password: YOUR_PASSWORD
    sni: proxy.example.com
    udp: true
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `password` | Пароль сервера Trojan. |
| `sni` | Имя в рукопожатии TLS, совпадающее с сертификатом сервера. |
| `network` | По умолчанию TCP; укажите ws или grpc, если так настроен сервер. |
| `ws-opts` / `grpc-opts` | Путь транспорта, Host или grpc-service-name. |
| `ss-opts` | Если сервер использует слой Shadowsocks из Trojan-Go, укажите `enabled: true`, а также выданные `method` и `password`. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/trojan/).
