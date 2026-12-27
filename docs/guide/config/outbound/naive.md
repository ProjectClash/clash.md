---
title: NaiveProxy
description: Add NaiveProxy nodes to Clash from a naive+https link, a subscription, a sing-box configuration, or by hand, and see which options aren't supported.
---

# NaiveProxy

An HTTPS proxy that connects with Chrome's network stack. Enter the address,
username, and password, and you're set.

Available from version 1.0.22: 1.0.22 (269) on iPhone and iPad, 1.0.22 (222) on
Mac, and 1.0.22 (90) on Apple TV.

## How to add one {#add}

### From a link {#link}

Go to **Proxies**, tap + in the top-right corner, and paste the link. On Mac,
click + and choose **Add from a Share Link…**. These links work:

```text
naive+https://[user]:[pass]@proxy.example.com:443#Name
naive+quic://[user]:[pass]@proxy.example.com:443#Name
```

- `naive+quic://` turns on **Use QUIC** for you. `naive://` is read as
  `naive+https://`.
- No place to paste a link after you tap +? This profile runs as written. Go to
  **Profiles** › **Nodes** and paste the link there, then go back to **Proxies**,
  tap +, and choose **Choose from Nodes…**. On Mac, click + › **Add from a Share
  Link…** again to find it.
- With no port, Clash uses 443.
- If the username or password contains `@`, `:`, or `/`, write it as `%40`,
  `%3A`, or `%2F`.

### From a subscription {#subscription}

If your subscription has NaiveProxy nodes, add it like any other. It also works
as a [proxy provider](/guide/config/proxy-providers). If one NaiveProxy link in
it is wrong, only that link is skipped and the other nodes still work.

### From a sing-box configuration {#sing-box}

Paste the whole configuration into
**Add Profile (+) › Use Custom Nodes › File › Paste YAML text** (on Mac, the
second step is **Add Source**) to create a profile. QUIC, UDP over TCP, request
headers, the CA certificate, and ECH come along. On iPhone and iPad, if you see a
list of nodes first, scroll to the bottom, tap **Create Nodes**, then choose
**File**.

- Sections such as `dns` and `route` can stay. If the file has comments (`//` or
  `#`), delete them first; a file with comments won't import.
- When you add it by URL on Apple TV, set **Rules** to Default Rules or Lazy
  Rules. With Profile's own rules, the profile has no nodes.

Only have the NaiveProxy part? Wrap it like this, then paste it:

```json
{
  "outbounds": [
    {
      "type": "naive",
      "tag": "Node",
      "server": "proxy.example.com",
      "server_port": 443,
      "username": "YOUR_USERNAME",
      "password": "YOUR_PASSWORD",
      "tls": { "enabled": true, "server_name": "proxy.example.com" }
    }
  ]
}
```

### By hand {#manual}

1. Go to **Proxies**, tap + in the top-right corner, and choose
   **New Node**. On Mac, click + and choose **New Node…**.
2. Set **Proxy Type** to **NaiveProxy**.
3. Enter a name, the server address, username, and password. The port is already
   443; change it if yours is different.
4. Tap **Save**.

## Which options to turn on {#options}

- **Use QUIC**: turn it on only if your server offers HTTP/3. Not sure? Leave it
  off.
- **UDP over TCP**: works only if the server runs sing-box or mihomo. While it's
  off, UDP traffic such as games and calls doesn't use this node. See
  [UDP Fallback](/guide/udp-fallback) for what that means for web pages.
- **SNI** (under **TLS**): if the server address is an IP address, enter the
  domain name on the certificate here.
- **CA Certificate** (under **TLS**): needed only if your own CA issued the
  server's certificate. Paste all of it, including the BEGIN and END lines.

## Options that aren't supported {#unsupported}

| Option | What happens if you set it |
| --- | --- |
| Skip certificate checks, `skip-cert-verify` | No effect. The certificate is still checked. For your own CA, use `ca` |
| Certificate fingerprint, `fingerprint` | The node won't connect. Remove it |
| Client certificate, `certificate` and `private-key` | The node won't connect. Remove them |
| REALITY, `reality-opts` | The node won't connect. Remove it |
| Plain HTTP, `protocol: http` | The node won't connect. Use `https` or `quic` |
| `insecure-concurrency`, `idle-timeout`, `tunnel-timeout` | No effect. The node still connects |

You don't need `tls`, `alpn`, `client-fingerprint`, or `smux`.

## If it won't connect {#troubleshooting}

- **The certificate is valid for too long**: use one valid for 90 days or less.
  The limit is 200 days now, and 100 days for certificates issued from March 15,
  2027. Certificates from your own CA have the same limit.
- **Check its TLS settings**: make sure the name on the certificate matches the
  SNI and the certificate hasn't expired. If QUIC is on, turn it off and test
  again for a clearer message.
- **The server didn't answer as NaiveProxy**: check the address, username, and
  password. NaiveProxy may also not be set up correctly on the server.
- **The password is refused**: check that the username isn't blank. Without a
  username, the password isn't used.
- **Try another port**: Chrome's network stack refuses ports such as 25, 6000,
  and 10080. Move the server to a different one.

## Node example

Merge this node into the configuration's `proxies` list. Replace the example address and credentials. If you rename `Node`, update group references too.

The fields are the same as in mihomo 1.19.36, so a NaiveProxy node from a mihomo
guide works here as it is. You need 1.0.22 (272) or later on iPhone and iPad,
1.0.22 (225) or later on Mac, or 1.0.22 (92) or later on Apple TV.

```yaml
proxies:
  - name: Node
    type: naive
    server: proxy.example.com
    port: 443
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    # Optional: remove the leading # from the lines you need
    #protocol: quic # for a naive+quic:// node
    #udp: true # UDP over TCP takes these three lines
    #udp-over-tcp: true
    #udp-over-tcp-version: 2
    #extra-headers: "X-Name: value\r\nX-Other: value" # extra request headers
```

## Protocol fields

| Field | How to configure it |
| --- | --- |
| `username` / `password` | The username and password for the server. Set both. |
| `sni` | The name on the certificate; `server` when omitted. |
| `protocol` | `https`, the default, uses HTTP/2; `quic` uses HTTP/3. |
| `congestion-controller` | Congestion control for QUIC: `bbr`, `bbr2`, `cubic`, or `reno`; automatic when omitted. Only applies with `protocol: quic`. Only Clash has this field; other mihomo clients ignore it. |
| `udp` / `udp-over-tcp` | Set both to true to send UDP through this node; the server must run sing-box or mihomo. |
| `udp-over-tcp-version` | `1` or `2`. When omitted, Clash uses 2 and mihomo uses 1. |
| `extra-headers` | Extra request headers, each as `Name: value`, with `\r\n` between them. `Host`, `Padding`, `Proxy-Authorization`, and names starting with `-` aren't allowed. In the app, it's under **More Fields**. |
| `ca` | Your own CA's certificate as PEM text, not a file path; system certificates when omitted. |
| `ech-opts` | Set it if the server supports ECH. See [TLS](./tls#ech-and-tls-wrappers). |

### Older spelling {#older-spelling}

Nodes that use `quic: true` or a `headers` list still work, so you don't have to
change them. If a node has both spellings, `protocol` and `extra-headers` win.

[Groups and rules](../proxies#complete-configuration) · [Common fields](../proxies#common-fields) · [TLS](./tls)
