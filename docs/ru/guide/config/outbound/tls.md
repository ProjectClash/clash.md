---
title: TLS и сертификаты
---

# TLS и сертификаты {#tls-and-certificates}

Параметры TLS указываются у самого узла; используйте поля, которые поддерживает его протокол. Адрес сервера, имя для TLS и HTTP Host могут различаться; каждое значение должно соответствовать сервису.

## Общие поля {#common-fields}

| Поле | Для чего |
| --- | --- |
| `tls` | Включает TLS там, где он необязателен: HTTP, SOCKS5, VMess, VLESS; Trojan, AnyTLS и NaiveProxy и так используют TLS |
| `sni` / `servername` | Имя в рукопожатии TLS; в VMess и VLESS это servername, в большинстве других типов — sni |
| `alpn` | Список протоколов, например `[h2, http/1.1]`; должен совпадать с сервером |
| `skip-cert-verify` | Обычно не указывайте или оставьте false, чтобы сертификаты проверялись; узлы [NaiveProxy](./naive#unsupported) проверяют их всегда |
| `name-cert-verify` | Другое имя для проверки сертификата; SNI при этом не меняется |
| `fingerprint` | Полный отпечаток сертификата SHA-256, а не отпечаток открытого ключа или браузера |
| `client-fingerprint` | Профиль рукопожатия клиента, например chrome, для протоколов, которые его поддерживают; сертификат сервера не заменяет |
| `certificate` / `private-key` | Сертификат клиента в PEM и ключ к нему или доступные для чтения пути, если сервер требует mTLS |

## VLESS с REALITY {#vless-with-reality}

```yaml
proxies:
  - name: Reality-Node
    type: vless
    server: proxy.example.com
    port: 443
    uuid: 00000000-0000-4000-8000-000000000001
    network: tcp
    tls: true
    servername: cover.example.com
    client-fingerprint: chrome
    flow: xtls-rprx-vision
    reality-opts:
      public-key: SERVER_REALITY_PUBLIC_KEY
      short-id: "0123456789abcdef"
    udp: true
```

Замените uuid, servername, public-key и short-id значениями сервиса. flow оставляйте, только если на сервере включен Vision. Для обычного TLS удалите reality-opts: эти поля не превратят сервер в REALITY.

## ECH и обертки TLS {#ech-and-tls-wrappers}

`ech-opts.enable: true` включает ECH. В config укажите конфигурацию ECH сервиса в Base64 или не заполняйте его, чтобы попробовать найти ее через DNS. Будет ли ECH работать, зависит от протокола и сервера.

Для ShadowTLS, Restls и JLS есть shadow-tls-opts, restls-opts и jls-opts. Каждой обертке нужен соответствующий сервис. Например, у поддерживаемого узла с ShadowTLS v3 может быть такой фрагмент:

```yaml
shadow-tls-opts:
  version: 3
  password: YOUR_SHADOWTLS_PASSWORD
```

Этот пароль не связан с паролем узла. SNI берется из sni или servername узла. Не включайте несколько оберток сразу. В Snell используется obfs-opts, а в Shadowsocks — настройки плагина.

При ошибках сертификата, прежде чем менять настройки, проверьте имя хоста, время на устройстве, цепочку сертификатов и не устарел ли отпечаток.

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/tls/).
