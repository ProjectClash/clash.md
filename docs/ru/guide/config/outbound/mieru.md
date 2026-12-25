---
title: Mieru
---

# Mieru {#mieru}

В Mieru используется поле `transport`, а не `network`, как в других протоколах. В этом примере один порт TCP.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: mieru
    server: proxy.example.com
    port: 443
    transport: TCP
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    multiplexing: MULTIPLEXING_LOW
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `port` / `port-range` | Укажите что-то одно: порт или диапазон. С port-range: "4000-4010" уберите port. |
| `transport` | TCP или UDP, как на сервере. |
| `username` / `password` | Имя пользователя и пароль Mieru. |
| `multiplexing` | MULTIPLEXING_OFF, MULTIPLEXING_LOW, MULTIPLEXING_MIDDLE или MULTIPLEXING_HIGH. |
| `handshake-mode` | HANDSHAKE_STANDARD или HANDSHAKE_NO_WAIT; второй не ждет завершения рукопожатия. |
| `traffic-pattern` | Шаблон трафика в Base64. Укажите выданное значение, если оно требуется. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/mieru/).
