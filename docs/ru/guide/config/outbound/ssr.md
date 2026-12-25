---
title: ShadowsocksR
---

# ShadowsocksR {#shadowsocksr}

Шифрование, протокол и обфускация в SSR настраиваются отдельно. Перенесите все значения с сервера без изменений; не меняйте местами protocol и obfs и не используйте `type: ss`.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: ssr
    server: proxy.example.com
    port: 443
    cipher: chacha20-ietf
    password: YOUR_PASSWORD
    protocol: auth_sha1_v4
    obfs: tls1.2_ticket_auth
    udp: true
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `cipher` / `password` | Шифр и пароль сервера. |
| `protocol` / `protocol-param` | Протокол SSR и его параметр; если protocol-param не используется, не указывайте его. |
| `obfs` / `obfs-param` | Метод обфускации и его параметр, как на сервере. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/ssr/).
