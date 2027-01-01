---
title: Настройка DNS
---

# Настройка DNS {#dns-configuration}

Здесь задается, какие DNS-серверы определяют адреса и что получают приложения: реальные IP или Fake-IP. В примере используется DoH; замените серверы на те, что доступны из вашей сети.

```yaml
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 1.1.1.1
  nameserver:
    - https://cloudflare-dns.com/dns-query
  proxy-server-nameserver:
    - https://cloudflare-dns.com/dns-query
  fake-ip-filter:
    - '+.lan'
    - '+.local'
```

## Какой сервер за что отвечает {#resolver-roles}

| Поле | Чьи адреса определяет | Когда нужно |
| --- | --- | --- |
| `default-nameserver` | Домены самих DNS-служб | Начальный DNS по IP-адресу для серверов DoH/DoT, заданных доменом |
| `nameserver` | Обычные назначения | Серверы по умолчанию |
| `nameserver-policy` | Домены, подходящие под условие | Отдельный DNS для доменов внутренней сети или определенных сайтов |
| `x-clash-ssid-nameservers` | Обычные домены назначения в указанной сети Wi-Fi | Чтобы дома или на работе использовать местный DNS, см. [Выбор DNS по SSID](#choose-dns-by-ssid) |
| `proxy-server-nameserver` | Домены прокси-серверов | Чтобы DNS и прокси не ждали друг друга по кругу, особенно если DNS идет по правилам |
| `proxy-server-nameserver-policy` | Отдельные домены прокси-серверов | Требует непустого `proxy-server-nameserver` |
| `direct-nameserver` | Назначения прямых соединений | Отдельные серверы для прямых соединений |
| `direct-nameserver-follow-policy` | Применять ли политики к прямому DNS | Имеет смысл только вместе с `direct-nameserver` |
| `fallback` / `fallback-filter` | Резервные ответы по условию | Выбор по домену или по ответу основного сервера; это не просто повтор после тайм-аута |

Формы записи сервера: `1.1.1.1` (UDP), `tcp://1.1.1.1`, `tls://1.1.1.1` (DoT) и `https://cloudflare-dns.com/dns-query` (DoH). Нестандартный порт указывайте в адресе. `system` означает системный DNS; как он работает на устройствах Apple, описано ниже.

## Политики по доменам, hosts и режимы ответа {#domain-policies-hosts-and-resolution-modes}

```yaml
hosts:
  printer.home.arpa: 192.168.1.20
dns:
  use-hosts: true
  nameserver-policy:
    '+.home.arpa': 192.168.1.1
```

Добавьте это в свою конфигурацию: `hosts` пишется на верхнем уровне, а `nameserver-policy` — внутри уже существующего раздела `dns`; второй такой раздел не создавайте. Адреса локальной сети замените адресами своего устройства и DNS-сервера.

`enhanced-mode: fake-ip` отдает приложениям подставные адреса, `redir-host` — настоящие ответы. При `fake-ip-filter-mode: blacklist` домены из списка получают реальные IP. При `whitelist` Fake-IP получают только домены из списка. Диапазон и TTL обычно менять не нужно.

## Выбор DNS по SSID {#choose-dns-by-ssid}

```yaml
dns:
  x-clash-ssid-nameservers:
    Home: 192.168.1.1
    Office:
      - 10.0.0.53
      - https://dns.example.com/dns-query
```

В сети `Home` адреса доменов определяет `192.168.1.1`. При смене сети Wi-Fi DNS-серверы меняются сами, а кэш DNS один раз очищается. Добавьте это в уже существующий раздел `dns` и укажите свои названия сетей Wi-Fi и DNS-серверы.

- Пишите название сети Wi-Fi целиком; регистр важен, шаблоны здесь не работают. Для каждого названия нужен хотя бы один сервер, иначе вся конфигурация не загрузится.
- Домены из `nameserver-policy` по-прежнему идут туда, куда указано там. Для остальных вместо `nameserver` и `fallback` используются эти серверы.
- Если заданы `proxy-server-nameserver` или `direct-nameserver`, адреса прокси-серверов и прямых соединений по-прежнему определяют они. Чтобы и прямые соединения использовали эти серверы, включите `direct-nameserver-follow-policy`.

Это собственное поле Clash, другие клиенты его не понимают. На каких платформах и с какой версии оно работает, см. [Маршрутизация по SSID](./rules#route-by-ssid).

## DNS сети EasyTier на macOS {#easytier-overlay-dns-on-macos}

На Mac адреса узлов сети EasyTier определяются через `easytier://<node-name>`,
например `easytier://Node` в записи `nameserver-policy`.
Имя должно совпадать с именем исходящего подключения EasyTier. Этот DNS отвечает только на запросы
IPv4 (записи A) и обратные запросы IPv4 (PTR) внутри виртуальной сети и не заменяет обычный публичный DNS. В SDK для iOS/iPadOS/tvOS
реализации EasyTier нет. См.
[пример DNS и маршрутов EasyTier](./outbound/easytier#overlay-dns-and-routing).

## DNS по правилам {#follow-routing-rules-for-dns}

Добавьте `respect-rules: true` в существующий раздел DNS и оставьте `proxy-server-nameserver`, доступный без прокси: выбранный прокси должен сначала подключиться сам. Без необходимости не сочетайте это с `prefer-h3`.

`cache-algorithm` принимает `lru` или `arc`. `ipv6: false` влияет на ответы AAAA; на Apple TV действует еще и настройка «Стек IP» в приложении.

## Поведение на платформах и статус полей {#platform-behavior-and-field-status}

Пока Clash подключен, DNS остается включенным. Для источников system и DHCP берутся прежде всего адреса серверов, полученные до подключения; недоступные записи отбрасываются или заменяются, а политика, оставшаяся без адресов, может вернуть ошибку имени. `dns.ipv6` по умолчанию false, поэтому, если его не менять, приложения не получают адреса IPv6 (AAAA); результат зависит и от глобального `ipv6`. На iPhone, iPad и Mac значение действует как написано; на Apple TV учитывается еще и настройка «Стек IP» в приложении.

На iPhone, iPad и Apple TV каждый DNS-сервер хранит в кэше до 1024 ответов, если `cache-max-size` не указан или равен 0; на macOS и в исходном mihomo — 4096. Любое другое значение действует как написано.

Поле listen в разделе DNS открывает отдельную DNS-службу по TCP/UDP; в обычной работе она не нужна. Аутентификация прокси, allow-lan и секрет контроллера не защищают ее единым образом.

<ConfigFieldMatrix lang="ru" category="dns" />

Источник: [mihomo](https://wiki.metacubex.one/config/dns/).
