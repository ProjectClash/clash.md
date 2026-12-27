---
title: Inbound
---

# Inbound

Device traffic is captured through [TUN / Network Extension](./inbound). Add local proxy ports when software needs to connect explicitly using HTTP or SOCKS.

## Local proxy ports

```yaml
mixed-port: 7890
allow-lan: false
bind-address: 127.0.0.1
```

In the software's proxy settings, enter host `127.0.0.1`, port `7890`, and HTTP or SOCKS5. This address refers to the same device, not a remote proxy server.

| Field | Purpose |
| --- | --- |
| `port` | HTTP proxy port |
| `socks-port` | SOCKS proxy port |
| `mixed-port` | HTTP and SOCKS on one port |
| `allow-lan` | With `true`, other devices on your network can use these ports; without `authentication`, they need no password. See [below](#allow-lan) |
| `bind-address` | Binding address; use `127.0.0.1` for local-only access |
| `authentication` | Credentials list, such as `["user:YOUR_PASSWORD"]` |
| `skip-auth-prefixes` | Source ranges allowed to bypass entry authentication, only when needed |
| `lan-allowed-ips` / `lan-disallowed-ips` | Allowed or denied source IP ranges |

### Sharing with other devices on your network {#allow-lan}

If your configuration has `allow-lan: true` and no `authentication`, other devices on the
same network can use your proxy without a password once you connect (unless
`bind-address` is `127.0.0.1`). You don't need to allow it in the app first.

- **To turn it off**: write `allow-lan: false`, or delete the line.
- **To require a password**: add `authentication`, such as `["user:YOUR_PASSWORD"]`.

You can also change this in the app. It takes effect the next time you connect:

- **iPhone, iPad, and Mac**: go to **More › LAN Proxy Share**, under “Profile Port”.
  “Allow LAN Connections” belongs to this configuration and changes only this one. Until
  you change it, it follows the configuration. Add user names and passwords in “Proxy
  Accounts”.
- **Apple TV**: go to **More › Share on this network**. “Let devices on your network use
  your profile's ports” covers every configuration. When it's off, nothing is shared, even
  if a configuration says `true`. When it's on, each configuration decides.

## Custom listeners

This creates another local mixed entry with a separate port to avoid conflicting with `7890` above:

```yaml
listeners:
  - name: Local-Proxy
    type: mixed
    listen: 127.0.0.1
    port: 7891
    users:
      - username: user
        password: YOUR_PASSWORD
```

`name` identifies the entry, `type` selects its protocol, `listen` is the local address, and `port` is the listening port. `users` configures this entry's credentials. Normal device capture does not require listeners. Custom services must also meet protocol certificate, authentication, and system listening requirements.

### Mieru listeners {#mieru}

Starting with version 1.0.23, a listener with `type: mieru` only accepts clients that
send a user hint. Clients using mieru 3.30.1 or earlier, or mihomo 1.19.23 or
earlier, don't send one and can no longer connect; update them.

`user-hint-is-mandatory` makes no difference now, on or off, and you can delete it.
Mieru nodes you connect to from Clash are not affected.

## Platform behavior and field status

redir-port, tproxy-port, and Linux iptables settings do not operate on Apple platforms. Proxy authentication and allow-lan do not uniformly protect DNS or controllers; see [Security](./security).

<ConfigFieldMatrix category="inbound" />

Reference: [mihomo](https://wiki.metacubex.one/config/inbound/).
