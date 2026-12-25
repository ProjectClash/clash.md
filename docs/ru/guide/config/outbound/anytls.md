---
title: AnyTLS
---

# AnyTLS {#anytls}

Начните с пароля и имени хоста сервера. Сочетание AnyTLS с REALITY не поддерживается.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: anytls
    server: proxy.example.com
    port: 443
    password: YOUR_PASSWORD
    sni: proxy.example.com
    udp: true
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `password` / `sni` | Пароль сервера и имя для TLS. |
| `client-fingerprint` | Необязательный отпечаток клиента TLS, например chrome. |
| `idle-session-check-interval` | Как часто проверять простаивающие сеансы, в секундах; по умолчанию 30. |
| `idle-session-timeout` | Сколько живет простаивающий сеанс, в секундах; по умолчанию 30. |
| `min-idle-session` | Наименьшее число простаивающих сеансов, которые остаются открытыми; по умолчанию 0. |
| `client-metadata` | Метаданные клиента. Указывайте, только если их требует сервис. |
| `disable-reuse` | При true для каждого соединения открывается свой сеанс, а не используется уже открытый; по умолчанию false. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/anytls/).
