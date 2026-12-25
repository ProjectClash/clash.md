---
title: Встроенные исходящие подключения
---

# Встроенные исходящие подключения {#built-in-outbounds}

В правилах можно указать DIRECT, чтобы подключаться напрямую, и REJECT, чтобы отклонять соединения. Учетные данные сервера для этого не нужны.

```yaml
rules:
  - DOMAIN-SUFFIX,blocked.example,REJECT
  - MATCH,DIRECT
```

Если нужны дополнительные настройки, опишите узел с именем. Значения type пишутся строчными буквами:

```yaml
proxies:
  - name: Direct-IPv4
    type: direct
    ip-version: ipv4
  - name: Internal-DNS
    type: dns
```

Direct подключается к самому адресу назначения. DNS передает DNS-запросы встроенной службе DNS; обычный трафик сайтов через него не идет. DNS-серверы настраиваются в разделе [DNS](../dns).

## Повторная проверка правил {#match-rules-again}

Rematch может присвоить соединению имя и начать проверку правил заново или перейти к подправилу, указанному в target-sub-rule. В этом примере трафик example.com получает метку, а затем идет напрямую:

```yaml
proxies:
  - name: Mark-Work
    type: rematch
    target-rematch-name: work
rules:
  - REMATCH-NAME,work,DIRECT
  - DOMAIN-SUFFIX,example.com,Mark-Work
  - MATCH,DIRECT
```

Правило, которое обрабатывает метку, ставьте раньше правила, которое ее присваивает, иначе проверка зациклится. Для обычной маршрутизации хватает простых правил, без rematch.

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/direct/).
