---
title: Наборы правил
---

# Наборы правил {#rule-providers}

В наборе правил собраны условия. Сами записи содержат только условия, а выход выбирает правило `RULE-SET`. Замените `Proxy` ниже своим узлом или группой.

```yaml
rule-providers:
  Work:
    type: inline
    behavior: classical
    payload:
      - DOMAIN-SUFFIX,example.com
      - IP-CIDR,192.0.2.0/24,no-resolve
rules:
  - RULE-SET,Work,DIRECT
  - MATCH,Proxy
```

## Какой формат выбрать {#choosing-a-format}

| `behavior` | Пример записи | Что содержит |
| --- | --- | --- |
| `domain` | `+.example.com` | Шаблоны доменов |
| `ipcidr` | `192.0.2.0/24` | Диапазоны IP |
| `classical` | `DOMAIN-SUFFIX,example.com` | Условия правил маршрутизации без имени выхода |

В удаленных файлах `format: yaml` записи лежат внутри `payload:`. В `format: text` — по одной записи на строку. `format: mrs` — двоичный формат, он поддерживает `domain` и `ipcidr`; писать его как обычный текст нельзя.

## Удаленный набор правил {#remote-rule-provider}

```yaml
rule-providers:
  Work:
    type: http
    url: https://rules.example.com/work.yaml
    interval: 86400
    behavior: domain
    format: yaml
```

Содержимое загружаемого файла `work.yaml`:

```yaml
payload:
  - '+.example.com'
  - 'intranet.example.net'
```

| Поле | Как заполнять |
| --- | --- |
| `type` | `http`, `file` или `inline` |
| `url` | Адрес ресурса HTTP |
| `path` | Путь к локальному файлу или кэшу; для типа HTTP можно не указывать. У каждого набора путь должен быть свой |
| `interval` | Интервал обновления в секундах |
| `proxy` | Существующий узел или группа для загрузки |
| `header` | Заголовки HTTP, значения — списки |
| `size-limit` | Предел загрузки в байтах; `0` — здесь без ограничения |
| `payload` | Встроенные правила для `inline` |

Значение `behavior` должно соответствовать содержимому файла. Если загруженный набор не срабатывает, проверьте его формат, имя набора в `RULE-SET` и порядок правил.

## Поведение на платформах и статус полей {#platform-behavior-and-field-status}

Удаленные правила может заранее подготовить приложение, или они загрузятся после запуска. Когда обновление большого набора правил загрузится в фоне, откройте Clash один раз, и новое содержимое заработает. tvOS может очистить кэш, поэтому ресурсы должны оставаться доступными для загрузки.

<ConfigFieldMatrix lang="ru" category="rule-providers" />

Источник: [mihomo](https://wiki.metacubex.one/config/rule-providers/).
