---
title: GOST Relay
---

# GOST Relay {#gost-relay}

Для сервера GOST Relay укажите `type: gost-relay`. С удаленной группой прокси типа relay это никак не связано.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: gost-relay
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    udp: true
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `username` / `password` | Учетные данные сервера; не указывайте, если они не нужны. |
| `tls` / `sni` | Для Relay поверх TLS включите tls и укажите подходящий sni. |
| `mux` | Включайте, только если сервер поддерживает такой же режим мультиплексирования. |
| `forward` | Режим фиксированной пересылки; должен совпадать с настройкой сервера. |
| `udp` | Разрешает пересылку UDP, если сервер ее поддерживает. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)
