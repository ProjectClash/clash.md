---
title: NTP
---

# NTP {#ntp}

Включайте NTP, если ядру нужна поправка времени для работы протоколов. Обычно хватает настроек по умолчанию.

```yaml
ntp:
  enable: true
  server: time.apple.com
  port: 123
  interval: 30
  write-to-system: false
  dialer-proxy: DIRECT
```

| Поле | Как заполнять |
| --- | --- |
| `enable` | Включает синхронизацию времени |
| `server` / `port` | Сервер NTP и порт UDP; в примере `time.apple.com:123` |
| `interval` | Интервал синхронизации в **минутах**, здесь 30 |
| `dialer-proxy` | Через что идут запросы; если это другой узел, он должен поддерживать UDP |
| `write-to-system` | На платформах Apple всегда выключено; часы устройства не меняются |

Если синхронизация не удается, проверьте, проходит ли UDP и работает ли выбранное исходящее подключение.

## Поведение на платформах и статус полей {#platform-behavior-and-field-status}

NTP дает протоколам поправку времени, а часы устройства не меняет.

<ConfigFieldMatrix lang="ru" category="ntp" />

Источник: [mihomo](https://wiki.metacubex.one/config/ntp/).
