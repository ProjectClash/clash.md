---
title: Routing rules
---

# Routing rules

A rule contains a type, a condition, and an outbound. Define a `Proxy` node or group before using this example. It proxies `example.com` and subdomains, sends specified LAN ranges direct, rejects other UDP port 443 traffic, then sends the rest direct.

```yaml
rules:
  - DOMAIN-SUFFIX,example.com,Proxy
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - AND,((NETWORK,UDP),(DST-PORT,443)),REJECT
  - MATCH,DIRECT
```

## Ordering and outbounds

Rules run from top to bottom, so the domain rule precedes the UDP 443 rule. Put specific conditions first and `MATCH` last. Use a node, group, `DIRECT`, or `REJECT` as the outbound. To proxy remaining traffic, change the final rule to `MATCH,Proxy`.

## Common conditions

| Type | Example condition | Matches |
| --- | --- | --- |
| `DOMAIN` | `www.example.com` | Exact domain |
| `DOMAIN-SUFFIX` | `example.com` | Domain and subdomains |
| `DOMAIN-KEYWORD` | `example` | Text within a domain |
| `DOMAIN-WILDCARD` | `*.example.com` | `*` / `?` wildcard pattern |
| `DOMAIN-REGEX` | `^api[0-9]+\.example\.com$` | Regular expression |
| `IP-CIDR` / `IP-CIDR6` | `192.0.2.0/24` / `2001:db8::/32` | Destination IP ranges |
| `GEOIP` / `IP-ASN` | `CN` / `13335` | IP region or autonomous system; requires data |
| `GEOSITE` | `category-ads-all` | Available domain dataset category |
| `DST-PORT` / `SRC-PORT` | `443` / `10000-20000` | Destination or source ports |
| `NETWORK` | `TCP` / `UDP` | Transport type |
| `SUBNET` | `SSID:Home` | The Wi-Fi network you're on; see [Route by SSID](#route-by-ssid) |
| `RULE-SET` | `Work` | Reference a [rule provider](./rule-providers) |
| `SUB-RULE` | `(NETWORK,UDP),UDP-Traffic` | Enter [sub-rules](./sub-rules) |

Append `no-resolve` to a destination-IP rule to avoid resolving a domain solely for that rule. Already available IP information can still match; this does not disable DNS.

The highest port is 65535. Starting with version 1.0.23, a port rule that goes past it,
such as `DST-PORT,20000-70000,Proxy`, keeps the whole configuration from loading;
before, it gave no error but matched other ports. In a rule provider, only that line
is skipped.

## Combined conditions and source metadata

`AND` requires all conditions, `OR` any condition, and `NOT` inverts one. Put the outbound after the nested conditions, as in `AND,((NETWORK,UDP),(DST-PORT,443)),REJECT`.

`SRC-IP-CIDR`, `SRC-GEOIP`, and `SRC-IP-ASN` match source addresses. `IN-NAME`, `IN-TYPE`, `IN-PORT`, and `IN-USER` match inbound metadata, whose availability depends on the actual entry point. They do not identify an app. See process-routing platform differences below.

## Route by SSID

To route traffic differently on a particular Wi-Fi network, use a `SUBNET` rule. Here, `example.com` connects directly on `Home` and goes through `Proxy` on every other network. Replace `Home` with your Wi-Fi name.

```yaml
rules:
  - AND,((DOMAIN-SUFFIX,example.com),(SUBNET,SSID:Home)),DIRECT
  - DOMAIN-SUFFIX,example.com,Proxy
  - MATCH,DIRECT
```

| Rule | Matches when |
| --- | --- |
| `SUBNET,SSID:Home` | You're on the Wi-Fi network named `Home`; case-sensitive |
| `SUBNET,SSID:Office*` | The name fits the pattern: `*` is any run of characters, `?` is one Latin letter, digit, or symbol |
| `SUBNET,BSSID:00:11:22:33:44:55` | You're on that access point; not case-sensitive, and patterns work too |
| `SUBNET,Home` | Short form: the name, the BSSID, or the router's IP address is exactly this |

| Platform | Route by SSID |
| --- | --- |
| iPhone and iPad | Not supported for now; `SSID:` and `BSSID:` never match |
| Mac | In the beta, 1.0.23 (229) and later. Allow location access when macOS asks: macOS gives the Wi-Fi name only to apps that have it. Clash doesn't read your location |
| Apple TV | Unsupported: the system doesn't share the Wi-Fi name. You can match the router's address instead, as in `SUBNET,ROUTER:192.168.1.1`, but other networks whose router has the same address match too |

- When you change Wi-Fi networks, the rules follow, for new connections only. Right after you join one, `SSID:` rules don't match until Clash has read its name.
- `NOT,((SUBNET,SSID:Home))` means "not on `Home`". It also matches when the name can't be read, so it always matches on iPhone, iPad, and Apple TV, and on a Mac without location access.
- Said no on your Mac? Turn on Clash in **System Settings › Privacy & Security › Location Services**. Until then, `SSID:` and `BSSID:` never match; everything else works as usual.
- On a Mac, keep Clash open; closing its window is fine. A few seconds after you choose **Quit (Leave VPN Active)**, `SSID:` and `BSSID:` stop matching. Open Clash again and they work.
- If the name contains a comma, write `?` in its place. Inside `AND`, `OR`, and `NOT`, do the same for parentheses.
- If several access points share one name, use `SSID:`. The system may not tell Clash when you move between them, so `BSSID:` can lag behind.
- Stash's `ssid-policy` and Quantumult X's `ssid=` policies have no effect here. Rewrite them as the rules above.

These rules also work in [rule providers](./rule-providers), [sub-rules](./sub-rules), and [modules](/guide/modules#write-a-module). To choose DNS servers the same way, see [Choose DNS by SSID](./dns#choose-dns-by-ssid).

## Process routing

**macOS supports process name, process path, and UID routing**, although process
information may be unavailable for some connections.

iOS/iPadOS and tvOS cannot reliably route by these process identities. Use destination
domains, IPs, ports, or network types instead. Process regex or wildcard rules can
still match empty identities; `.*` or `*` does not prove an app was identified.
Unsupported UID rules are removed on these platforms; a logical rule containing
a UID condition may also be removed in full.

App signatures and Team IDs are unavailable for rule matching here.

See [rule providers](./rule-providers) for rule resources and [sub-rules](./sub-rules) for named rule groups.

<ConfigFieldMatrix category="rules" />

Reference: [mihomo](https://wiki.metacubex.one/config/rules/).
