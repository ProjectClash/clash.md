---
title: Sudoku
---

# Sudoku {#sudoku}

В этом примере HTTPMask выключен: сервер должен принимать соединения без него. Если используется CDN или обратный прокси, настройте httpmask по параметрам сервера, одной смены порта на 443 недостаточно.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: sudoku
    server: proxy.example.com
    port: 443
    key: YOUR_CLIENT_KEY
    aead-method: chacha20-poly1305
    padding-min: 2
    padding-max: 7
    table-type: prefer_ascii
    httpmask:
      disable: true
    enable-pure-downlink: false
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `key` | Общий ключ или шестнадцатеричный ключ этого протокола, выданный сервисом; обычный закрытый ключ PEM не подойдет. |
| `aead-method` | chacha20-poly1305, aes-128-gcm или none, как на сервере. |
| `padding-min` / `padding-max` | Доля заполнения в процентах, 0–100; максимум не может быть меньше минимума. |
| `table-type` | prefer_ascii, prefer_entropy, up_ascii_down_entropy или up_entropy_down_ascii. |
| `httpmask` | Включите, если нужна обертка HTTP; mode, tls, host и path-root должны совпадать с сервером. |
| `enable-pure-downlink` | Режим нисходящего потока; должен совпадать с сервером. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/sudoku/).
