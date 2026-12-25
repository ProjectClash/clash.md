---
title: Списки узлов
---

# Списки узлов {#proxy-providers}

Список узлов (proxy provider) загружает сразу набор узлов. Замените `url` адресом подписки, который возвращает YAML с узлами. В группе поле `use` ссылается на имя списка.

```yaml
proxy-providers:
  Subscription:
    type: http
    url: https://subscription.example.com/nodes.yaml
    interval: 3600
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 300
      timeout: 5000
    override:
      additional-prefix: "Sub-"
proxy-groups:
  - name: Proxy
    type: select
    use: [Subscription]
rules:
  - MATCH,Proxy
```

## Поля списка узлов {#provider-fields}

| Поле | Как заполнять |
| --- | --- |
| Имя списка | В примере `Subscription`; должно быть уникальным |
| `type` | `http` — загрузить по ссылке, `file` — прочитать локальный файл, `inline` — узлы записаны прямо здесь |
| `url` | Адрес загрузки для списка типа HTTP |
| `path` | Путь к локальному файлу или кэшу; у каждого списка он должен быть свой. Для типа HTTP его можно не указывать, тогда путем управляет клиент |
| `interval` | Интервал обновления списка в секундах; с проверкой доступности не связан |
| `proxy` | Узел или группа, через которые идет загрузка; не выбирайте то, что зависит от этого же еще не загруженного списка |
| `header` | Заголовки запроса, значения — списки, например `Authorization: ["Bearer YOUR_TOKEN"]` |
| `filter` / `exclude-filter` | Регулярные выражения: какие узлы оставить или исключить по имени |
| `override` | Заменяет параметры загруженных узлов; `additional-prefix` и `additional-suffix` помогают различать имена |
| `health-check` | `enable`, `url`, `interval` в секундах, `timeout` в миллисекундах и `lazy` для проверки по требованию |

## Формат загружаемого файла {#downloaded-file-format}

В загружаемом YAML должен быть список `proxies`. Каждая запись устроена так же, как [исходящий прокси](./proxies):

```yaml
proxies:
  - name: Node-A
    type: trojan
    server: proxy.example.com
    port: 443
    password: YOUR_PASSWORD
    sni: proxy.example.com
    udp: true
```

Для `type: inline` уберите `url` и запишите узлы в поле `payload` этого списка. Для `file` укажите в `path` заранее подготовленный файл, доступный приложению.

## Поведение на платформах и статус полей {#platform-behavior-and-field-status}

Удаленные ресурсы может заранее подготовить приложение или загрузить ядро уже после подключения. Если узлы не появились, проверьте состояние списка. tvOS может очистить кэш, поэтому удаленные ресурсы должны оставаться доступными для загрузки.

<ConfigFieldMatrix lang="ru" category="proxy-providers" />

Источник: [mihomo](https://wiki.metacubex.one/config/proxy-providers/).
