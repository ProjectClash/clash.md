---
title: Цепочка через dialer-proxy
---

# Цепочка через dialer-proxy {#chaining-with-dialer-proxy}

dialer-proxy определяет, через какое исходящее подключение идти к узлу. В этом примере путь такой: устройство → Entry → Exit → адрес назначения.

```yaml
proxies:
  - name: Entry
    type: socks5
    server: entry.example.com
    port: 1080
    username: YOUR_ENTRY_USER
    password: YOUR_ENTRY_PASSWORD
  - name: Exit
    type: trojan
    server: exit.example.com
    port: 443
    password: YOUR_EXIT_PASSWORD
    sni: exit.example.com
    dialer-proxy: Entry
proxy-groups:
  - name: Proxy
    type: select
    proxies: [Exit]
rules:
  - MATCH,Proxy
```

Замените оба сервера и учетные данные своими. dialer-proxy указывается у Exit, потому что соединение с Exit устанавливается через Entry. Можно указать и имя группы, но выбранный в ней узел не должен вести обратно к тому же узлу. Если это случилось, узел не подключится, пока в группе не выбран другой; на остальные узлы это не влияет. До версии 1.0.23 в таком случае отключался весь VPN.

Если внешнему транспорту нужен UDP, как в случае QUIC, промежуточное подключение должно его передавать. Начните с обычной цепочки по TCP, как в этом примере: узлы, которые работают по отдельности, не обязательно заработают в любой цепочке.

Источник: [mihomo](https://wiki.metacubex.one/config/proxies/dialer-proxy/).
