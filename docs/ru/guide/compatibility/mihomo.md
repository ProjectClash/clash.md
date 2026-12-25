---
title: Совместимость Clash с mihomo, Clash Verge Rev, FlClash, Clash Nyanpasu, ClashMi и OpenClash
description: Перенесите YAML-конфигурации mihomo, ссылки на профили, узлы и правила из Clash Verge Rev, FlClash, Clash Nyanpasu, ClashMi, OpenClash или ShellCrash в Clash для iPhone и iPad.
head:
  - - link
    - rel: canonical
      href: https://clash.md/ru/guide/compatibility/mihomo
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/mihomo
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Конфигурации каких клиентов mihomo работают с Clash?","acceptedAnswer":{"@type":"Answer","text":"Стандартные файлы конфигурации и ссылки на подписку из клиентов mihomo, таких как Clash Verge Rev, FlClash, Clash Nyanpasu, ClashMi, OpenClash и ShellCrash, импортируются прямо в Clash вместе с узлами, группами прокси и правилами."}},{"@type":"Question","name":"Можно ли использовать ссылку на профиль из Clash Verge Rev в Clash для iOS?","acceptedAnswer":{"@type":"Answer","text":"Да. Добавьте в Clash ту же ссылку на подписку. Если она не добавляется, в разделе «Идентификация при загрузке» выберите FlClash или Clash Verge и попробуйте снова."}},{"@type":"Question","name":"Как использовать конфигурацию OpenClash в Clash для iOS?","acceptedAnswer":{"@type":"Answer","text":"Импортируйте стандартный файл конфигурации mihomo напрямую, а затем задайте в Clash нужные правила и настройки. Настройки плагина OpenWrt остаются на роутере."}}]}'
---

# Совместимость с клиентами mihomo {#full-compatibility-with-mihomo-clients}

Файлы конфигурации и ссылки на подписку из клиентов mihomo, таких как Clash Verge
Rev или FlClash, импортируются прямо в Clash. Узлы, группы прокси и правила
переносятся вместе с ними, и вводить серверы по одному заново не нужно.

У настроек настольных систем, таких как системный прокси, переключатель TUN и
системные маршруты, не всегда есть прямое соответствие. См.
[настройку TUN](/ru/guide/config/inbound).

## Популярные клиенты mihomo {#popular-mihomo-clients}

| Клиент | Основные платформы | Как перейти на Clash |
| --- | --- | --- |
| [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev) | Windows, macOS, Linux | Импортируйте файл конфигурации или добавьте ту же ссылку на подписку |
| [FlClash](https://github.com/concord-net/FlClash) | Windows, macOS, Linux, Android | Импортируйте файл конфигурации или добавьте ту же ссылку на подписку |
| [Clash Nyanpasu](https://github.com/libnyanpasu/clash-nyanpasu) | Windows, macOS, Linux | Импортируйте файл конфигурации или добавьте ту же ссылку на подписку |
| [ClashMi](https://github.com/KaringX/clashmi) | iOS, macOS, Android, Windows, Linux | Импортируйте файл конфигурации или добавьте ту же ссылку на подписку |
| [OpenClash](https://github.com/vernesong/OpenClash) | OpenWrt | Импортируйте стандартный файл конфигурации mihomo; настройки плагина остаются в OpenWrt |
| [ShellCrash](https://github.com/juewuy/ShellCrash) | Роутеры и среды командной строки | Импортируйте стандартный файл конфигурации mihomo; настройки установки и службы остаются на прежнем месте |

Другие варианты есть в документации mihomo:
[список сторонних инструментов и клиентов](https://wiki.metacubex.one/startup/client/client/).

## Что переносится напрямую? {#what-moves-directly}

- файлы конфигурации и ссылки на подписку;
- узлы и списки узлов;
- группы прокси и их проверки задержки;
- правила и наборы правил;
- DNS и другие настройки, которые поддерживает Clash.

## Что работает иначе {#connect-platform-settings}

- Темы, расположение окон, сочетания клавиш, запуск при входе в систему, резервные
  копии и плагины роутера относятся к прежнему клиенту и не переносятся вместе с
  конфигурацией. Если они нужны, настройте их в Clash заново; доступные
  возможности зависят от устройства.
- `tun.enable: false` в конфигурации не выключит туннель Clash и не переведет его в
  режим, где работает только порт прокси. Настройки для Linux или Android на
  устройствах Apple не действуют. См. [справочник полей TUN](/ru/guide/config/inbound#fields).
- Если ваш клиент собирает итоговую конфигурацию с помощью Merge, Mixin,
  переопределений или скриптов, экспортируйте готовый файл конфигурации или просто
  возьмите исходную ссылку на подписку.

## Самый быстрый способ перейти {#fastest-migration-path}

1. Найдите в нынешнем клиенте ссылку на подписку, которой пользуетесь.
2. В Clash нажмите **Добавить профиль** и вставьте ее.
3. Если она не добавляется, в разделе **Идентификация при загрузке** выберите
   FlClash или Clash Verge и попробуйте снова ([где это найти](/ru/guide/compatibility#how-remote-requests-identify-clash)).
4. Обновите профиль и проверьте, что группы, правила и узлы на месте.
5. Проверьте задержку, выберите узел и подключитесь.

## На iPhone и iPad {#apple-platform-differences}

Правила с компьютера, которые направляют трафик по процессу или приложению, на
iPhone и iPad нужно заменить правилами по домену, IP или набору правил. Интерфейсы
роутера, прозрачное проксирование и настройки брандмауэра остаются на роутере.

Вернитесь к [обзору совместимости](/ru/guide/compatibility).
