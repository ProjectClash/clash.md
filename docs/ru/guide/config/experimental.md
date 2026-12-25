---
title: Экспериментальные настройки
---

# Экспериментальные настройки {#experimental-configuration}

Эти параметры решают отдельные проблемы совместимости. Если ни один из них вам не нужен, не добавляйте раздел вовсе.

```yaml
experimental:
  quic-go-disable-gso: false
  quic-go-disable-ecn: false
  dialer-ip4p-convert: false
```

| Поле | Что делает |
| --- | --- |
| `quic-go-disable-gso` | `true` просит реализацию QUIC не использовать сегментацию пакетов GSO |
| `quic-go-disable-ecn` | `true` просит не использовать в QUIC уведомления о перегрузке ECN |
| `dialer-ip4p-convert` | Преобразует адреса в кодировке IP4P; включайте, только если их использует сервер |
| `fingerprints` | Старое поле, ни на что не влияет; отпечаток сертификата задается у нужного узла |

Меняйте только тот параметр, который относится к проблеме, и проверяйте на новых соединениях.

## Поведение на платформах и статус полей {#platform-behavior-and-field-status}

Флаги, включенные через quic-go-disable-ecn и quic-go-disable-gso, могут действовать, пока не завершится процесс расширения. Если вернуть false, перезагрузить конфигурацию или подключиться заново, немедленный возврат к прежнему поведению не гарантирован.

<ConfigFieldMatrix lang="ru" category="experimental" />

Источник: [mihomo](https://wiki.metacubex.one/config/experimental/).
