---
title: Hysteria
---

# Hysteria {#hysteria}

Это Hysteria v1. В Hysteria2 другие поля аутентификации и обфускации; не смешивайте их конфигурации.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: hysteria
    server: proxy.example.com
    port: 443
    auth-str: YOUR_PASSWORD
    protocol: udp
    up: 20 Mbps
    down: 100 Mbps
    sni: proxy.example.com
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `auth-str` | Строка аутентификации, выданная сервером. |
| `protocol` | В примере udp; faketcp не поддерживается ни на одной из трех платформ Apple. |
| `up` / `down` | Пропускная способность на отправку и загрузку; явно указывайте Mbps и реальные значения. |
| `obfs` | Строка обфускации. Указывайте, только если обфускация включена на сервере. |
| `ports` | Необязательный список для смены портов (port hopping); в Hysteria v1 поле port все равно нужно. |
| `hop-interval` | Вместе с `ports`: как часто переходить на другой порт, в секундах; по умолчанию 10. |
| `fast-open` | Начинает отправку, не дожидаясь подтверждения сервера, поэтому ждать приходится меньше; по умолчанию выключено. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/hysteria/).
