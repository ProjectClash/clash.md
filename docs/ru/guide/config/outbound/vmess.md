---
title: VMess
---

# VMess {#vmess}

В этом примере VMess поверх WebSocket и TLS. Для обычного TCP укажите `network: tcp` и удалите `ws-opts`; TLS оставьте, только если его использует сервер. Другие варианты см. в разделе [«Транспорты»](./transport).

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: vmess
    server: proxy.example.com
    port: 443
    uuid: 00000000-0000-4000-8000-000000000001
    alterId: 0
    cipher: auto
    tls: true
    servername: proxy.example.com
    network: ws
    ws-opts:
      path: /proxy
      headers:
        Host: proxy.example.com
    udp: true
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `uuid` | Замените UUID из примера тем, который выдал сервер. |
| `alterId` | Для обычных конфигураций с AEAD — 0; для старых серверов укажите их значение. |
| `cipher` | auto, none, zero, aes-128-gcm или chacha20-poly1305, как у сервиса. |
| `network` / `ws-opts` | В примере WebSocket; его path и Host должны совпадать с сервером. |
| `tls` / `servername` | Включение TLS и имя в рукопожатии; в VMess это servername. |
| `packet-encoding` | packetaddr или xudp. Указывайте, только если сервер использует такое кодирование UDP. |
| `global-padding` / `authenticated-length` | Укажите true, если они включены на сервере; значения должны совпадать. Иначе не указывайте. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/vmess/).
