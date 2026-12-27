---
title: Исходящие прокси
---

# Исходящие прокси {#outbound-proxies}

В списке proxies описаны узлы. У каждой записи есть протокол и параметры сервера, а группы и правила ссылаются на нее по имени.

## Полная конфигурация {#complete-configuration}

Здесь есть все: DNS, узел Trojan, группа с ручным выбором и правила маршрутизации. Перед импортом замените адрес сервера и пароль: с адресами и паролями из примера подключиться нельзя.

```yaml
mode: rule
log-level: info
dns:
  enable: true
  enhanced-mode: fake-ip
  nameserver:
    - https://1.1.1.1/dns-query
proxies:
  - name: Node
    type: trojan
    server: proxy.example.com
    port: 443
    password: YOUR_PASSWORD
    sni: proxy.example.com
    udp: true
proxy-groups:
  - name: Proxy
    type: select
    proxies: [Node, DIRECT]
rules:
  - MATCH,Proxy
```

После импорта и подключения выберите Node в группе Proxy. Новые узлы дописывайте в тот же список proxies, а их имена добавляйте в группу. Второй ключ proxies на верхнем уровне не создавайте.

## Настройка по протоколам {#configure-by-protocol}

На странице каждого протокола есть пример узла и описание полей. Во всех примерах узел называется Node; если берете несколько, дайте им разные имена.

Clash поддерживает 25 протоколов. EasyTier работает только на Mac; на iPhone, iPad и
Apple TV узлы EasyTier сохраняются, но соединения через них отклоняются.

| Протокол | `type` в YAML |
| --- | --- |
| [HTTP / HTTPS](./outbound/http) | `http` |
| [SOCKS5](./outbound/socks5) | `socks5` |
| [Shadowsocks](./outbound/ss) | `ss` |
| [ShadowsocksR](./outbound/ssr) | `ssr` |
| [Snell](./outbound/snell) | `snell` |
| [VMess](./outbound/vmess) | `vmess` |
| [VLESS](./outbound/vless) | `vless` |
| [Trojan](./outbound/trojan) | `trojan` |
| [AnyTLS](./outbound/anytls) | `anytls` |
| [NaiveProxy](./outbound/naive) | `naive` |
| [Mieru](./outbound/mieru) | `mieru` |
| [Sudoku](./outbound/sudoku) | `sudoku` |
| [Hysteria](./outbound/hysteria) | `hysteria` |
| [Hysteria2](./outbound/hysteria2) | `hysteria2` |
| [TUIC](./outbound/tuic) | `tuic` |
| [ShadowQUIC](./outbound/shadowquic) | `shadowquic` |
| [GOST Relay](./outbound/gost-relay) | `gost-relay` |
| [WireGuard](./outbound/wireguard) | `wireguard` |
| [Tailscale](./outbound/tailscale) | `tailscale` |
| [ZeroTier](./outbound/zerotier) | `zerotier` |
| [EasyTier (macOS)](./outbound/easytier) | `easytier` |
| [SSH](./outbound/ssh) | `ssh` |
| [MASQUE](./outbound/masque) | `masque` |
| [TrustTunnel](./outbound/trusttunnel) | `trusttunnel` |
| [OpenVPN](./outbound/openvpn) | `openvpn` |

## Общие поля {#common-fields}

| Поле | Как использовать |
| --- | --- |
| `name` | Уникальное имя узла; группы и правила должны писать его точно так же |
| `type` | Значение из таблицы строчными буквами, а не название протокола |
| `server` / `port` | Адрес и порт сервера; у Tailscale, ZeroTier и EasyTier свои сетевые параметры, у WireGuard с несколькими пирами — другая структура |
| `udp` | Включает UDP там, где он поддерживается; у HTTP и SSH UDP от этого не появится, а NaiveProxy нужен еще и `udp-over-tcp` |
| `ip-version` | dual, ipv4, ipv6, ipv4-prefer или ipv6-prefer — какие адреса узла использовать |
| `dialer-proxy` | Узел или группа, через которые идет подключение к этому узлу; см. [цепочки прокси](./outbound/dialer-proxy) |
| `tfo` / `mptcp` | Запрашивает TCP Fast Open или Multipath TCP; сработает ли, зависит от системы и соединения |
| `smux` | Только для серверов с поддержкой sing-mux; обычно оставляйте выключенным |

Параметры аутентификации, TLS и транспорта у каждого протокола свои. `interface-name` у узла работает как написано, но обычно он не нужен: если указать неверный интерфейс, узел не подключится. На устройствах Apple `interface-name` на верхнем уровне не действует, а `routing-mark` не действует нигде.

## TLS, транспорты и мультиплексирование {#tls-transports-and-multiplexing}

- [TLS и сертификаты](./outbound/tls): SNI, servername, проверка сертификата, REALITY и ECH.
- [Транспорты](./outbound/transport): фрагменты для WebSocket, gRPC, HTTP/2, XHTTP и других.
- [Цепочки прокси](./outbound/dialer-proxy): подключение к одному узлу через другой.
- [Встроенные исходящие подключения](./outbound/built-in): DIRECT, DNS, REJECT и rematch.

Если сервер поддерживает sing-mux, добавьте в узел этот фрагмент с тем же протоколом, что на сервере:

```yaml
smux:
  enabled: true
  protocol: h2mux
  max-connections: 4
  min-streams: 4
```

Поле protocol принимает h2mux, smux или yamux. max-streams используется вместо max-connections / min-streams; не задавайте оба варианта сразу. padding включайте, только если он требуется. only-tcp: true оставляет UDP вне этого мультиплексирования.

## Что проверить после настройки {#check-after-configuring}

Убедитесь, что узел подключается, группа его выбирает, а правила ссылаются на нужную группу. При ошибках TLS проверьте имя в сертификате, при тайм-аутах — адрес сервера и транспорт, при проблемах с UDP — поддерживают ли его узел и промежуточные подключения.

[Списки узлов](./proxy-providers) загружают узлы, [группы](./proxy-groups) выбирают выход, а [правила](./rules) решают, какие соединения через него идут.

<ConfigFieldMatrix lang="ru" category="proxies" />

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/).
