---
title: Подправила
---

# Подправила {#sub-rules}

Подправила — это список правил с именем, который выполняется, когда сработало условие. В примере трафик UDP уходит в `UDP-Traffic`: порт 443 отклоняется, остальной UDP идет напрямую. Прочий трафик идет через `Proxy` — узел или группу, которые нужно определить.

```yaml
rules:
  - SUB-RULE,(NETWORK,UDP),UDP-Traffic
  - MATCH,Proxy
sub-rules:
  UDP-Traffic:
    - DST-PORT,443,REJECT
    - MATCH,DIRECT
```

Формат записи: `SUB-RULE,(condition),sub-rule-name`, скобки обязательны. Имя должно совпадать с ключом в `sub-rules`. Правила внутри списка проверяются по порядку; добавьте `MATCH`, чтобы явно указать, куда идет остальной трафик. Не ссылайтесь подправилами друг на друга по кругу.

## Поведение на платформах и статус полей {#platform-behavior-and-field-status}

Ограничения по процессам те же, что у [правил маршрутизации](./rules): на iOS/tvOS не определяйте приложения по процессу.

<ConfigFieldMatrix lang="ru" category="sub-rules" />

Источник: [mihomo](https://wiki.metacubex.one/config/sub-rule/).
