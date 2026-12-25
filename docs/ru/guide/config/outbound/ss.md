---
title: Shadowsocks
---

# Shadowsocks {#shadowsocks}

Сначала проверьте cipher и password, затем добавьте плагин, если он нужен серверу. Для simple obfs укажите `plugin: obfs`, а внутри `plugin-opts` — `mode: http` или `tls` и `host`. Настройки плагина не связаны с общими настройками TLS узла.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: ss
    server: proxy.example.com
    port: 443
    cipher: chacha20-ietf-poly1305
    password: YOUR_PASSWORD
    udp: true
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `cipher` | Шифр, как на сервере, например aes-128-gcm, aes-256-gcm или chacha20-ietf-poly1305. |
| `password` | Пароль сервера. Для SS2022 нужен выданный ключ в Base64, а не произвольный пароль. |
| `plugin` / `plugin-opts` | Плагин и его параметры. Указывайте, только если сервер использует плагин. |
| `udp-over-tcp` / `udp-over-tcp-version` | Указывайте, только если сервер поддерживает UDP over TCP той же версии. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/ss/).
