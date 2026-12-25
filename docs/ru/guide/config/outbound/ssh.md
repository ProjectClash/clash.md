---
title: SSH
---

# SSH {#ssh}

Сервер SSH должен разрешать пересылку TCP. В примере вход по паролю; для входа по ключу укажите private-key. Значение host-key возьмите у администратора сервера: если оставить поле пустым, будет принят любой ключ хоста. UDP через SSH не передается.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: ssh
    server: proxy.example.com
    port: 22
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `username` / `password` | Учетные данные для входа по SSH. |
| `private-key` | Содержимое закрытого ключа или доступный для чтения путь к нему, для входа по ключу. |
| `private-key-passphrase` | Парольная фраза зашифрованного закрытого ключа. |
| `host-key` | Список ключей хоста, по которым проверяется подлинность сервера. |
| `host-key-algorithms` | Список допустимых алгоритмов ключа хоста, если он нужен. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/ssh/).
