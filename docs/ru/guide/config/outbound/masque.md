---
title: MASQUE
---

# MASQUE {#masque}

Используйте ключи и адреса, выданные сервисом, а не учетные данные обычного HTTP-прокси. Для h3-l4proxy нужен соответствующий сервис, и UDP этот режим не поддерживает: задайте для него udp: false.

## Пример узла {#node-example}

Добавьте этот узел в список proxies своей конфигурации. Замените адреса, идентификаторы и учетные данные из примера своими. Если переименуете Node, измените имя и в группах.

```yaml
proxies:
  - name: Node
    type: masque
    server: proxy.example.com
    port: 443
    private-key: YOUR_BASE64_EC_PRIVATE_KEY
    public-key: SERVER_BASE64_PUBLIC_KEY
    ip: 10.10.0.2/32
    network: h3
    udp: true
```

## Поля протокола {#protocol-fields}

| Поле | Что указать |
| --- | --- |
| `private-key` | Выданный сервисом закрытый ключ EC (SEC1, DER) в Base64; это не ключ WireGuard. |
| `public-key` | Открытый ключ ECDSA удаленной стороны (PKIX, DER) в Base64. |
| `ip` / `ipv6` | Адреса клиента в туннеле, можно в форме CIDR. |
| `network` | h3 или h2 — для IP-туннелей; h3-l4proxy включает другой режим пересылки. |
| `sni` / `mtu` | Имя сервиса для TLS и MTU туннеля. |
| `remote-dns-resolve` / `dns` | DNS-серверы, которые определяют адреса назначения внутри этого подключения. |
| `ip-stack` | Сетевой стек внутри узла. Начиная с версий Clash 1.0.14 для iOS и iPadOS, 1.0.16 для macOS и 1.0.17 для tvOS сетевой стек один: если в `mode` указано `auto`, `gvisor` или `mips`, узел подключается как обычно и работает на этом стеке, а приложение сообщает, что настройка не действует. `congestion-controller` задает управление перегрузкой TCP: cubic (по умолчанию), reno или bbr; bbr3 работает как bbr. |

[Группы и правила](../proxies#complete-configuration) · [Общие поля](../proxies#common-fields) · [TLS](./tls) · [Транспорты](./transport)

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/masque/).
