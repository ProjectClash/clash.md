---
title: Clash compatibility with mihomo, sing-box, Surge, Quantumult X, Shadowrocket, Stash and Loon
description: Moving to Clash from mihomo, sing-box, Surge, Quantumult X, Shadowrocket, Stash, or Loon? How to bring over your Profile URLs, YAML configurations, and servers.
head:
  - - link
    - rel: canonical
      href: https://clash.md/guide/compatibility
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How do I move sing-box nodes to Clash?","acceptedAnswer":{"@type":"Answer","text":"Your best bet is a provider Profile URL that serves mihomo YAML. Otherwise, re-enter the server''s details in Clash by hand."}},{"@type":"Question","name":"How do I move Surge or Quantumult X nodes?","acceptedAnswer":{"@type":"Answer","text":"Use a Profile URL that serves mihomo YAML, or re-enter the server''s details by hand: its address and protocol settings."}},{"@type":"Question","name":"Can I reuse a Shadowrocket remote profile in Clash?","acceptedAnswer":{"@type":"Answer","text":"Yes, as long as your provider''s HTTPS Profile URL can serve mihomo YAML. Shadowrocket modules import into Clash Modules directly: just paste their links."}},{"@type":"Question","name":"How do I use ss:// links or Base64 node lists?","acceptedAnswer":{"@type":"Answer","text":"Convert them to mihomo YAML, or type their server, port, credentials, and protocol settings into the Clash node editor."}}]}'
---

# Clash compatibility with popular proxy apps

**Short answer:** Clash reads mihomo-format YAML directly, whether it's a file or comes from an HTTPS Profile URL. That includes the standard Clash / mihomo YAML Stash uses. Coming from sing-box, Surge, Quantumult X, Shadowrocket, or Loon? Your servers (Clash calls them nodes) still work: use a Profile URL that serves mihomo YAML, or enter each server's details by hand.

## Choose the app you use now

| Current app | Best way to bring your configuration | Your nodes | Details |
| --- | --- | --- | --- |
| Clash / mihomo | Standard mihomo YAML works as is | Work as is | [mihomo compatibility](/guide/compatibility/mihomo) |
| sing-box | Use a Profile URL that serves mihomo YAML, or convert it to mihomo YAML | Re-enter by hand if the protocol is supported | [sing-box compatibility](/guide/compatibility/sing-box) |
| Surge | Use a Profile URL that serves mihomo YAML, or re-enter nodes by hand | Re-enter by hand; Snell is supported too | [Surge compatibility](/guide/compatibility/surge) |
| Quantumult X | Use a Profile URL that serves mihomo YAML | Can also be re-entered by hand | [Quantumult X compatibility](/guide/compatibility/quantumult-x) |
| Shadowrocket | Use a Profile URL that serves mihomo YAML | Can also be re-entered by hand | [Shadowrocket compatibility](/guide/compatibility/shadowrocket) |
| Stash | Standard Clash / mihomo YAML works as is | Work as is | [Stash compatibility](/guide/compatibility/stash) |
| Loon | Use a Profile URL that serves mihomo YAML | Can also be re-entered by hand | [Loon compatibility](/guide/compatibility/loon) |

## What “compatible” means {#three-kinds-of-compatibility}

1. **Your configuration file works as is**: you reuse the whole thing.
2. **Your Profile URL works**: it serves mihomo YAML to Clash over HTTPS.
3. **Your servers work**: Clash connects directly to the same server.

Clash is broadly compatible on the last two: Profile URLs and servers.
Modules from popular proxy apps [import directly](#modules); other
app-specific settings can be rebuilt with mihomo YAML and Clash rules.

## What can Clash import directly?

| Source | Result |
| --- | --- |
| mihomo YAML configuration | Import directly |
| HTTPS Profile URL serving mihomo YAML | Add the URL directly. If the service expects a different app, change Download Identity ([see below](#how-remote-requests-identify-clash)) |
| Single-server share links such as `ss://` | Convert to mihomo YAML, or re-enter the server's details by hand |
| Base64 node list | Convert to mihomo YAML before import |
| QR code containing an HTTPS Profile URL | Scan to add a remote configuration |
| Module link from a popular proxy app | Paste into **Add Module** to import it directly |

See the [complete protocol list](/guide/protocols).

## Modules

Modules from other popular proxy apps work in Clash
[Modules](/guide/modules) without changes: paste the module link into **Add
Module**. Clash checks the file's contents first, then the link's file
extension:

| Format | How it is recognized | What takes effect |
| --- | --- | --- |
| Surge modules (`.sgmodule`), Shadowrocket modules (`.module`) | Also the fallback for any other INI-style module | Rules, URL / header / body rewrites, local mappings, `[MITM]` hostnames, scripts, `[Host]`, and panels; `[Proxy]` and `[Proxy Group]` are skipped |
| Loon plugins (`.plugin`, `.lpx`) | The extension, or a `[Rewrite]` or `[Argument]` section | `[Argument]` becomes the module's **Settings**; rules, rewrites, scripts, and MITM hostnames; only some `[General]` keys are supported |
| Stash overrides (`.stoverride`) | The extension, or YAML content | Rules and rule providers, MITM / rewrites / scripts under `http`, scheduled scripts, and tiles as panels; `proxies` is skipped |
| Quantumult X resources (`.conf`, `.snippet`) | The extension, or sections such as `rewrite_local`, `filter_local`, or `task_local` | Local sections only: `[rewrite_local]`, `[mitm]`, `[filter_local]`, and `[task_local]`; remote resources named by `rewrite_remote` or `filter_remote` are not fetched |

In every format, DNS scripts, rule scripts, and lines that swap in a different
certificate are ignored. The **Skipped** section in module details lists each
one and why.

Modules work on iPhone and iPad (Clash 1.0.13 or later) and Mac (Clash 1.0.15
or later). Apple TV doesn't support modules.

## How Clash identifies itself when downloading {#how-remote-requests-identify-clash}

When Clash downloads a Profile URL, it sends a `User-Agent` like this by
default:

```http
User-Agent: clash.meta/1.19.33 Clash/v1.0.13.152 Darwin/25.0.0 iPhone18,2
```

- `clash.meta/1.19.33`: the built-in core version. It starts the same way as
  mihomo's, so the service returns a mihomo-format configuration.
- `Clash/v1.0.13.152`: the Clash app version and build number.
- `Darwin/25.0.0`: the device's Darwin kernel version, which changes with system
  updates. It is not a system version such as "iOS 26" or "macOS 26".
- `iPhone18,2`: the Apple hardware model. On Mac, iPad, and Apple TV it is an
  identifier such as `Mac16,5`, `iPad14,5`, or `AppleTV6,2`, never the name you
  gave the device.

Every download for a configuration uses one `User-Agent`, chosen in this order:

1. A proxy or rule provider that sets its own `User-Agent` in `header` uses it.
2. Otherwise, the configuration's `global-ua` applies. Write it in the
   configuration file, or fill in **General Configuration › Download
   User-Agent** on the configuration page.
3. Otherwise, the app's Download Identity applies, which is the format above by
   default.

The same value is used when the app downloads and when the core updates proxy
providers, rule providers, and geo data in the background. The Profile URL
itself is the exception: Clash fetches it with the Download User-Agent you set
for that configuration in the app, or with Download Identity if you didn't set
one. A `global-ua` written inside the downloaded file isn't used to fetch that
same file.

If a service only accepts certain client names, switch to FlClash or Clash
Verge under **More › App Settings › Client Settings › Download Identity ›
Profile URL Compatibility**; on Apple TV, use **More › User-Agent**. There are
three options: Clash (the default), FlClash, and Clash Verge. You can't enter
your own. When a Profile URL answers with a redirect and the current identity
is not FlClash, the app retries once as FlClash.

The receiving service can see the app version, Darwin version, and hardware
model. The `User-Agent` contains no account, device name, or advertising
identifier.

## Frequently asked questions

### Can I reuse my Shadowrocket remote profile?

Yes, as long as your provider's HTTPS Profile URL can serve mihomo-compatible
YAML. Shadowrocket modules import directly: just paste their links. Your rules
and app settings need to be rebuilt in Clash. See the dedicated
[Shadowrocket compatibility guide](/guide/compatibility/shadowrocket).

### Can I use the same provider Profile URL?

Yes, if your provider can serve mihomo-compatible YAML. If the provider picks the format based on the app's name, switch Clash's Download Identity to FlClash or Clash Verge.

### Can I keep using the same server?

Yes, as long as Clash supports its protocol and every setting it needs.

### Does compatibility mean affiliation?

No. We name other apps only to show which configurations and protocols work
with Clash. The Clash app
([`ProjectClash/Clash-Client`](https://github.com/ProjectClash/Clash-Client)) and Clash Core, the core that powers it
([`ProjectClash/Clash`](https://github.com/ProjectClash/Clash)), are developed and maintained by ProjectClash, an
independent team.

Get the official Clash on the [App Store](https://apps.apple.com/app/id6794257189), the only place official releases
ship. It runs natively on iPhone, iPad, Mac, and Apple TV, is fully open source, and is completely free. Its
core is built on open-source projects including mihomo and sing-tun.

We are not Dreamacro's Clash (`Dreamacro/clash`), and certainly not Fndroid's Clash
for Windows (`Fndroid/clash_for_windows_pkg`); both were deleted from GitHub in
November 2023. We arrived on the App Store in August 2026 and are not affiliated
with either author.

Classic Clash profiles still work the way they always have, and so do your rules.
