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
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Can I reuse my Shadowrocket remote profile?","acceptedAnswer":{"@type":"Answer","text":"Yes. Add the same subscription URL to Clash. The mihomo format and Base64 node lists both work. Shadowrocket modules install from a pasted link. Rules and settings you made yourself need to be set up again in Clash."}},{"@type":"Question","name":"Can I use the same provider Profile URL?","acceptedAnswer":{"@type":"Answer","text":"Yes, if your provider serves the mihomo format or a Base64 node list. Some providers decide what to send based on the app''s name. If the URL won''t add, switch Download Identity to FlClash or Clash Verge and try again."}},{"@type":"Question","name":"Can I keep using the same server?","acceptedAnswer":{"@type":"Answer","text":"Yes, as long as Clash supports its protocol and every setting it needs."}},{"@type":"Question","name":"How do I use ss:// links or Base64 node lists?","acceptedAnswer":{"@type":"Answer","text":"Paste them into Add Profile (+) › Use Custom Nodes › File › Paste YAML text (on Mac, the second step is Add Source), as many as you like, and Clash creates a profile from them with Default Rules. Nodes it can''t use are skipped, and Clash tells you how many. To add one node to the profile you''re using, go to Proxies, tap + in the top-right corner, and paste the link (on Mac, click + and choose Add from a Share Link…)."}}]}'
---

# Clash compatibility with popular proxy apps

**Short answer:** If your subscription URL serves the mihomo format or a Base64 node list, add it to Clash and you're set. mihomo and Stash configuration files import as is. Coming from sing-box, Surge, Quantumult X, Shadowrocket, or Loon? Your servers (Clash calls them nodes) keep working as long as Clash supports their protocol, and modules from those apps install from a pasted link.

## Choose the app you use now

| You use | How to move over | Details |
| --- | --- | --- |
| Clash / mihomo | Import your configuration file, or add the same subscription URL | [mihomo compatibility](/guide/compatibility/mihomo) |
| Stash | Import your configuration file, or add the same subscription URL; overrides install as modules | [Stash compatibility](/guide/compatibility/stash) |
| sing-box | Use a subscription URL that serves the mihomo format, or paste in your whole configuration | [sing-box compatibility](/guide/compatibility/sing-box) |
| Surge | Use a subscription URL that serves the mihomo format (Snell nodes work too); modules install directly | [Surge compatibility](/guide/compatibility/surge) |
| Quantumult X | Use a subscription URL that serves the mihomo format; rewrites, filters, and tasks install as modules | [Quantumult X compatibility](/guide/compatibility/quantumult-x) |
| Shadowrocket | Add your subscription URL as is, and import nodes from an exported `.conf`; modules install directly | [Shadowrocket compatibility](/guide/compatibility/shadowrocket) |
| Loon | Use a subscription URL that serves the mihomo format; plugins install as modules | [Loon compatibility](/guide/compatibility/loon) |

## What you can bring with you {#three-kinds-of-compatibility}

- **Your whole configuration**, if it's a mihomo-format file. Import it as is.
- **Your subscription URL**, in the mihomo format or as a node list (Base64).
  Clash uses its nodes with Default Rules. To use the policy groups and rules in
  a mihomo-format one, open the profile and choose **Original Configuration**
  under **Rule Scheme**. On Apple TV, set **Rules** to **Profile's own rules**.
- **Your servers**, if Clash supports their protocol.
- **Your modules** from other apps. Paste the link; anything Clash can't use is
  listed under **Skipped**.

Settings and rules that only exist in another app don't come along. Set them up
again with Clash's own rules and settings.

## What can Clash import directly?

| What you have | What to do in Clash |
| --- | --- |
| A mihomo configuration file | Import it directly |
| A subscription URL (mihomo format or a Base64 node list) | Paste it into **Add Profile**. If it won't add, change your [Download Identity](#how-remote-requests-identify-clash) |
| A QR code for a subscription URL | Scan it |
| Node links such as `ss://` or `vmess://`, or a Base64 node list | Paste them into **Add Profile (+) › Use Custom Nodes › File › Paste YAML text** (on Mac, the second step is **Add Source**) to create a profile. To add one to the profile you're using, go to **Proxies**, tap + in the top-right corner, and paste the link (on Mac, click + and choose **Add from a Share Link…**) |
| A `.conf` exported from Shadowrocket | Follow [these steps](/guide/compatibility/shadowrocket#conf). Only the nodes come in |
| A module link from another app | Paste it into **Add Module** |

See the [complete protocol list](/guide/protocols).

## Modules

Modules from other apps work in Clash [Modules](/guide/modules) without
changes: on the **Modules** page, choose **Add Module** and paste the link. Clash
looks at what's in the file first, so an unusual file extension is usually fine.

| Your module | What works | What's skipped |
| --- | --- | --- |
| Surge modules (`.sgmodule`), Shadowrocket modules (`.module`) | Rules, rewrites, local mappings, scripts, hostnames for HTTPS decryption (`[MITM]`), `[Host]`, and panels | Anything that adds nodes (`[Proxy]`) or policy groups (`[Proxy Group]`) |
| Loon plugins (`.plugin`, `.lpx`) | Rules, rewrites, scripts, and hostnames for HTTPS decryption; `[Argument]` becomes the module's **Settings** | Part of `[General]`: only some keys are read |
| Stash overrides (`.stoverride`) | Rules and rule providers; HTTPS decryption, rewrites, and scripts under `http`; scheduled scripts; tiles become panels | Anything that adds nodes (`proxies`) |
| Quantumult X resources (`.conf`, `.snippet`) | The `[rewrite_local]`, `[mitm]`, `[filter_local]`, and `[task_local]` sections | Remote resources named by `rewrite_remote` or `filter_remote`. Add each `rewrite_remote` link as its own module; rule lists from `filter_remote` can't be added |

In every format, DNS scripts, rule scripts, and lines that swap in a different
certificate don't take effect. To see which lines were skipped and why, open the
module's details and check **Skipped**.

Modules work on iPhone and iPad from 1.0.13 and on Mac from 1.0.15. Apple TV
doesn't support them.

## How Clash identifies itself when downloading {#how-remote-requests-identify-clash}

When Clash downloads a subscription, it introduces itself with a `User-Agent`
like this by default:

```http
User-Agent: clash.meta/1.19.35 Clash/v1.0.22.272 Darwin/25.0.0 iPhone18,2
```

`clash.meta/1.19.35` is the core version. It's written the same way as mihomo's,
so services send Clash a mihomo-format configuration. After that come the client
version and build number, the system's Darwin version (not a version like
"iOS 26"), and the device model, such as `iPhone18,2`. The `User-Agent` carries
no account, device name, or advertising identifier.

To send something else:

- **For what one configuration downloads**: fill in **General Configuration ›
  Download User-Agent** on that configuration's page. Clash uses it to download
  the node links and rule sets inside. The subscription URL itself uses
  Download Identity, below.
- **For services that only accept certain apps**: go to **More ›
  Client Settings › Download Identity › Profile URL Compatibility** and pick
  FlClash or Clash Verge. On Apple TV, it's **More › User-Agent**. There are
  three options, Clash (the default), FlClash, and Clash Verge, and you can't
  enter your own.

## Frequently asked questions

### Can I reuse my Shadowrocket remote profile?

Yes. Add the same subscription URL to Clash. The mihomo format and Base64 node
lists both work. Shadowrocket modules install from a pasted link.
Rules and settings you made yourself need to be set up again in Clash. See the
[Shadowrocket compatibility guide](/guide/compatibility/shadowrocket).

### Can I use the same provider Profile URL?

Yes, if your provider serves the mihomo format or a Base64 node list. Some
providers decide what to send based on the app's name. If the URL won't add, switch your
[Download Identity](#how-remote-requests-identify-clash) to FlClash or Clash
Verge and try again.

### Can I keep using the same server?

Yes, as long as Clash supports its protocol and every setting it needs.

### How do I use `ss://` links or Base64 node lists?

Paste them into **Add Profile (+) › Use Custom Nodes › File › Paste YAML text** (on Mac, the second step is **Add Source**), as many as you like, and Clash
creates a profile from them with Default Rules. Nodes it can't use are skipped,
and Clash tells you how many. To add one node to
the profile you're using, go to **Proxies**, tap + in the top-right corner, and paste
the link (on Mac, click + and choose **Add from a Share Link…**).

On iPhone and iPad, if **Use Custom Nodes** shows a list of nodes first, scroll
to the bottom, tap **Create Nodes**, then choose **File**.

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
