---
title: Совместим ли Clash с Surge?
description: Как перенести профили Surge, узлы Snell, Shadowsocks, Trojan, WireGuard и политики маршрутизации в Clash для iOS.
head:
  - - link
    - rel: canonical
      href: https://clash.md/ru/guide/compatibility/surge
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/surge
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Как перенести профиль Surge в Clash?","acceptedAnswer":{"@type":"Answer","text":"Проще всего взять у провайдера ссылку на подписку в формате mihomo. Если ее нет, заново добавьте узлы в Clash по параметрам из профиля Surge и настройте в Clash группы прокси и правила. Модули Surge устанавливаются в «Модули» Clash по вставленной ссылке."}},{"@type":"Question","name":"Поддерживает ли Clash узлы Snell из Surge?","acceptedAnswer":{"@type":"Answer","text":"Да. Узлы Snell можно добавить через ссылку на подписку или файл конфигурации в формате mihomo либо вручную в редакторе узлов."}}]}'
---

# Совместим ли Clash с Surge? {#is-clash-compatible-with-surge}

**Узлы, которые поддерживают оба приложения, продолжают работать, а модули Surge устанавливаются напрямую. Группы прокси и правила нужно настроить в Clash заново.**

[У Surge свой формат профиля](https://manual.nssurge.com/getting-started/quick-start.html).
После перехода узлы по-прежнему подключаются, а модули устанавливаются по вставленной
ссылке.

## Какие узлы Surge можно использовать дальше? {#which-surge-nodes-can-be-reused}

Эти протоколы работают в обоих приложениях:

- HTTP и SOCKS;
- Shadowsocks;
- VMess и Trojan;
- WireGuard;
- Snell.

Такие узлы можно добавить через ссылку на подписку или файл конфигурации в формате
mihomo либо вручную в редакторе узлов, указав параметры сервера и протокола.

## Как перейти {#how-to-migrate}

1. Попросите у провайдера ссылку на подписку в формате mihomo (Clash) и добавьте ее
   в Clash через **Добавить профиль**.
2. Есть только профиль Surge? Добавьте узлы в Clash заново по параметрам из этого
   профиля.
3. Вставьте ссылки на модули Surge в разделе **Добавить модуль** в Clash.

## Как модули Surge работают в Clash? {#how-do-surge-modules-work-in-clash}

Модули Surge (`.sgmodule`) устанавливаются прямо в [модули](/ru/guide/modules) Clash: на
странице **Модули** нажмите **Добавить модуль** и вставьте ссылку на модуль.

- **Что работает**: правила, перезаписи, локальные записи, скрипты, имена хостов для
  расшифровки HTTPS (`[MITM]`), `[Host]` и панели.
- **Что пропускается**: `[Proxy]` и `[Proxy Group]`, а также DNS-скрипты, скрипты
  правил и подмена сертификатов. Что именно пропущено и почему, показано в разделе
  **Пропущено** в сведениях о модуле.
- Правила `SUBNET` с SSID или BSSID работают на платформах, указанных в разделе
  [Маршрутизация по SSID](/ru/guide/config/rules#route-by-ssid). `[SSID Setting]` пропускается.
- Все, чему нужна расшифровка HTTPS, заработает после установки сертификата и
  включения доверия к нему.

Модули работают на iPhone и iPad начиная с 1.0.13, на Mac — с 1.0.15. Apple TV их
не поддерживает.

## Что настроить в Clash заново {#what-to-configure-during-migration}

- группы прокси и правила маршрутизации — соберите их из групп и правил Clash;
- настройки приложения — под себя.

Если протокол и параметры совпадают, тот же сервер подключается сразу.

Вернитесь к [обзору совместимости](/ru/guide/compatibility).
