---
title: Прокси-протоколы, которые поддерживает Clash
description: 25 прокси-протоколов и сетевых протоколов, которые поддерживает Clash, и встроенные исходящие подключения, такие как DIRECT и REJECT; EasyTier работает только на Mac. Как добавить узлы на каждом устройстве Apple.
head:
  - - link
    - rel: canonical
      href: https://clash.md/ru/guide/protocols
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/protocols
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Какие прокси-протоколы поддерживает Clash?","acceptedAnswer":{"@type":"Answer","text":"Clash поддерживает 25 прокси-протоколов и сетевых протоколов, а также четыре встроенных исходящих подключения: DIRECT, DNS, REJECT и REMATCH. EasyTier работает только на Mac; на iPhone, iPad и Apple TV узлы EasyTier остаются в конфигурации, но трафик через них не идет."}},{"@type":"Question","name":"Как использовать в Clash ссылки ss:// и другие ссылки на узлы?","acceptedAnswer":{"@type":"Answer","text":"На iPhone, iPad и Mac вставьте ссылки или список узлов в Base64: «Добавить профиль» (+) › «Из своих узлов» › «Файл» › «Вставить текст YAML» (на Mac второй шаг — «Добавить источник»), и Clash создаст из них профиль. Если на iPhone или iPad сначала открывается список узлов, прокрутите его до конца, нажмите Создать узлы и выберите Файл. Узел можно также ввести вручную в редакторе узлов."}},{"@type":"Question","name":"Как перенести конфигурацию из другого приложения?","acceptedAnswer":{"@type":"Answer","text":"Удобнее всего ссылка на профиль в формате mihomo YAML. Конфигурацию sing-box можно вставить целиком, чтобы импортировать из нее узлы. Узлы из Surge или Quantumult X можно заново ввести в Clash по параметрам протокола."}},{"@type":"Question","name":"Что нужно, чтобы начать пользоваться Clash?","acceptedAnswer":{"@type":"Answer","text":"Возьмите конфигурацию mihomo или HTTPS-ссылку на профиль, которую вы сами выбрали и которой доверяете, и добавьте ее в Clash."}}]}'
---

# Прокси-протоколы, которые поддерживает Clash {#supported-proxy-protocols-in-clash}

Clash поддерживает **25 прокси-протоколов и сетевых протоколов**, а также четыре
[встроенных исходящих подключения](/ru/guide/config/outbound/built-in) — `DIRECT`, `DNS`, `REJECT` и
`REMATCH`. Всего типов исходящих подключений: 29. Запишите свои узлы (отдельные прокси-серверы) в
конфигурацию mihomo YAML и добавьте файл или HTTPS-ссылку на профиль, по которой
загружается такая конфигурация.

[EasyTier](/ru/guide/config/outbound/easytier) работает только на Mac. На iPhone, iPad и
Apple TV узлы EasyTier остаются в конфигурации, но трафик через них Clash не
отправляет.

## Полный список протоколов {#complete-protocol-list}

- [HTTP](/ru/guide/config/outbound/http) · [SOCKS](/ru/guide/config/outbound/socks5) · [Shadowsocks](/ru/guide/config/outbound/ss) · [ShadowsocksR](/ru/guide/config/outbound/ssr) · [Snell](/ru/guide/config/outbound/snell)
- [VMess](/ru/guide/config/outbound/vmess) · [VLESS](/ru/guide/config/outbound/vless) · [Trojan](/ru/guide/config/outbound/trojan) · [AnyTLS](/ru/guide/config/outbound/anytls) · [NaiveProxy](/ru/guide/config/outbound/naive) · [Mieru](/ru/guide/config/outbound/mieru)
- [Sudoku](/ru/guide/config/outbound/sudoku) · [Hysteria](/ru/guide/config/outbound/hysteria) · [Hysteria2](/ru/guide/config/outbound/hysteria2) · [TUIC](/ru/guide/config/outbound/tuic) · [ShadowQUIC](/ru/guide/config/outbound/shadowquic)
- [GOST Relay](/ru/guide/config/outbound/gost-relay) · [WireGuard](/ru/guide/config/outbound/wireguard) · [Tailscale](/ru/guide/config/outbound/tailscale) · [ZeroTier](/ru/guide/config/outbound/zerotier) · [SSH](/ru/guide/config/outbound/ssh)
- [EasyTier (macOS)](/ru/guide/config/outbound/easytier) · [MASQUE](/ru/guide/config/outbound/masque) · [TrustTunnel](/ru/guide/config/outbound/trusttunnel) · [OpenVPN](/ru/guide/config/outbound/openvpn)

## Как добавить свои узлы {#configuration-paths}

На всех трех платформах можно добавить HTTPS-ссылку на профиль, по которой
загружается корректный mihomo YAML. Остальное зависит от устройства:

- iPhone и iPad: файлы YAML, меню «Поделиться», буфер обмена, QR-коды со ссылкой на
  профиль и редактор узлов;
- Mac: файлы YAML, буфер обмена, QR-коды со ссылкой на профиль и редактор узлов;
- Apple TV: ссылки на профили — узлы загружаются вместе с ними — или восстановление
  профилей с iPhone, iPad или Mac из iCloud.

У вас ссылки вида `ss://`, `vmess://` или `naive+https://` либо список узлов в Base64?
На iPhone, iPad и Mac вставьте их через
**Добавить профиль (+) › Из своих узлов › Файл › Вставить текст YAML** (на Mac второй
шаг — **Добавить источник**), и получится профиль. Если на iPhone или iPad сначала
открывается список узлов, прокрутите его до конца, нажмите **Создать узлы** и
выберите **Файл**. Можно также ввести сервер, порт, учетные данные и параметры протокола в редакторе узлов.

## Перенос узлов из другого приложения {#move-nodes-from-another-app}

Clash работает с mihomo YAML. Переходите с sing-box (JSON), Surge или Quantumult X?
Удобнее всего ссылка на профиль в формате mihomo YAML. Такой ссылки нет? Вставьте
[конфигурацию sing-box целиком](/ru/guide/compatibility/sing-box#json), чтобы импортировать
из нее узлы. Узлы из остальных приложений введите в Clash заново по параметрам
протокола.

Самый простой путь для каждого приложения описан на странице
[«Совместимость»](/ru/guide/compatibility).

## Перед подключением {#configuration-essentials}

- Используйте серверы и учетные данные, которые выбрали сами и которым доверяете.
- Параметры TLS, транспорта, обфускации, UDP и аутентификации должны быть такими же,
  как на сервере.
- Выбирайте транспорт и режим UDP, которые поддерживает протокол.
- После сохранения проверьте задержку, затем попробуйте настоящее подключение.

## Частые вопросы {#frequently-asked-questions}

### Работает ли EasyTier на iPhone или Apple TV? {#can-i-use-easytier-on-iphone-or-apple-tv}

Нет, только на Mac. На iPhone, iPad и Apple TV узлы EasyTier остаются в конфигурации, но
трафик через них не идет. Настройка на Mac описана в
[руководстве по EasyTier](/ru/guide/config/outbound/easytier).

### Поддерживает ли Clash ShadowsocksR? {#does-clash-support-shadowsocksr}

Да. Просто вставьте ссылку `ssr://`. Узел можно добавить и через mihomo YAML, через
ссылку на профиль в формате mihomo YAML или ввести параметры в редакторе узлов.

### Поддерживает ли Clash WireGuard, OpenVPN и Tailscale? {#does-clash-support-wireguard-openvpn-and-tailscale}

Да, все три. Правильно заполните адреса, маршруты, учетные данные и другие обязательные
поля. Удастся ли подключиться, зависит еще от сервера, вашей сети и устройства Apple.

### Поддерживает ли Clash Hysteria2, TUIC и AnyTLS? {#does-clash-support-hysteria2-tuic-and-anytls}

Да. Любой из них можно добавить через mihomo YAML, через ссылку на профиль в
формате mihomo YAML или ввести узел вручную.

### Поддерживает ли Clash NaiveProxy? {#naiveproxy}

Да, начиная с версии 1.0.22. Вставьте ссылку `naive+https://` или `naive+quic://`,
импортируйте конфигурацию sing-box или введите узел вручную. См.
[NaiveProxy](/ru/guide/config/outbound/naive).

### Подключается ли Clash к серверам Snell, настроенным для Surge? {#does-clash-support-snell-for-surge-servers}

Да, в том числе к Snell v6. Добавьте сервер Snell в Clash, а затем заново соберите группы
прокси и правила из Surge в mihomo YAML.
