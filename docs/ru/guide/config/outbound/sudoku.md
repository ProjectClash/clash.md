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
    table-type: prefer_ascii
    httpmask:
      disable: true
    enable-pure-downlink: false
```

## Заполнение {#padding}

Начиная с версии 1.0.23 узлы Sudoku по умолчанию не добавляют заполнение. Раньше,
даже если ничего не указать, добавлялось 10–30 %. Чтобы заполнение осталось, добавьте
к узлу `padding-rate`:

```yaml
proxies:
  - name: Node
    type: sudoku
    # ...
    padding-rate: 0.3 # до 30 % заполнения
```

- Укажите число от 0 до 1. Со значением вне этого диапазона конфигурация не загрузится.
- `padding-min` и `padding-max` больше не действуют. Узел, в котором они остались,
  подключается как обычно; эти поля можно удалить.
- На iPhone, iPad и Mac можно также задать «Доля заполнения» в редакторе узлов.
- Версия 1.0.22 и более ранние не учитывают `padding-rate`. В них используются
  `padding-min` и `padding-max`, целые числа от 0 до 100.

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `key` | Общий ключ или шестнадцатеричный ключ этого протокола, выданный сервисом; обычный закрытый ключ PEM не подойдет. |
| `aead-method` | chacha20-poly1305, aes-128-gcm или none, как на сервере. |
| `padding-rate` | Сколько заполнения добавлять самое большее, от 0 до 1; по умолчанию 0, без заполнения. С версии 1.0.23. См. [выше](#padding). |
| `table-type` | prefer_ascii, prefer_entropy, up_ascii_down_entropy или up_entropy_down_ascii. |
| `httpmask` | Включите, если нужна обертка HTTP; mode, tls, host и path-root должны совпадать с сервером. |
| `enable-pure-downlink` | Режим нисходящего потока; должен совпадать с сервером. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/sudoku/).
