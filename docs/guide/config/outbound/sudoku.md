---
title: Sudoku
---

# Sudoku

This example disables HTTPMask for a corresponding raw connection. For a CDN or reverse proxy, configure httpmask from the server settings rather than only changing the port to 443.

## Node example

Merge this node into the configuration’s proxies list. Replace example addresses, identities, and credentials. If you rename Node, update group references too.

```yaml
proxies:
  - name: Node
    type: sudoku
    server: proxy.example.com
    port: 443
    key: YOUR_CLIENT_KEY
    aead-method: chacha20-poly1305
    table-type: prefer_ascii
    httpmask:
      disable: true
    enable-pure-downlink: false
```

## Padding {#padding}

Starting with version 1.0.23, Sudoku nodes add no padding unless you ask for it.
Before, a node that set nothing still added 10–30%. To keep padding, add
`padding-rate` to the node:

```yaml
proxies:
  - name: Node
    type: sudoku
    # ...
    padding-rate: 0.3 # up to 30% padding
```

- Write a number from 0 to 1. With anything outside that range, the configuration
  won't load.
- `padding-min` and `padding-max` no longer do anything. A node that still has them
  connects as usual, and you can delete them.
- On iPhone, iPad, and Mac, you can also set **Padding Rate** in the node editor.
- Version 1.0.22 and earlier ignore `padding-rate`. They use `padding-min` and
  `padding-max`, whole numbers from 0 to 100.

## Protocol fields

| Field | How to configure it |
| --- | --- |
| `key` | Use the shared key or protocol-specific hexadecimal key material supplied by the service, not a generic PEM private key. |
| `aead-method` | chacha20-poly1305, aes-128-gcm, or none, matching the server. |
| `padding-rate` | The most padding to add, from 0 to 1; the default, 0, adds none. From version 1.0.23. See [above](#padding). |
| `table-type` | prefer_ascii, prefer_entropy, up_ascii_down_entropy, or up_entropy_down_ascii. |
| `httpmask` | Enable for HTTP wrapping; match mode, tls, host, and path-root to the server. |
| `enable-pure-downlink` | Downlink mode must match the server. |

[Groups and rules](../proxies#complete-configuration) · [Common fields](../proxies#common-fields) · [TLS](./tls) · [Transports](./transport)

Reference: [mihomo](https://wiki.metacubex.one/config/proxies/sudoku/).
