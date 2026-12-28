---
title: Clash configuration best practices
description: "Why iOS users should prefer memory-efficient MRS rule sets, plus a beginner-friendly guide to choosing, importing, and checking Clash community templates."
keywords: [Clash best configuration, MRS rule set, iOS memory pressure, mihomo YAML template, Clash Core Profile, Clash configuration template]
jsonLd:
  "@context": https://schema.org
  "@type": HowTo
  name: Choose and import a Clash configuration template
  description: Choose a community template, add a trusted subscription URL, import it into Clash, and verify DNS, rule matches, and the actual exit route.
  inLanguage: en-US
  step:
    - "@type": HowToStep
      position: 1
      name: Choose a template
      text: Choose a regional template for one provider, the dual-provider version for two, or the per-service version to route services separately.
    - "@type": HowToStep
      position: 2
      name: Download and import
      text: Download the YAML file, then import it into Clash.
    - "@type": HowToStep
      position: 3
      name: Add the subscription URL
      text: Open Proxy Providers › Primary-VPS › Link in the configuration and paste your subscription URL.
    - "@type": HowToStep
      position: 4
      name: Save and enable
      text: Save the file, select it as the current configuration, and connect from Home.
    - "@type": HowToStep
      position: 5
      name: Check that it works
      text: Check DNS and WebRTC, rule matches, and the actual exit route, and test again whenever you change networks or nodes.
    - "@type": HowToStep
      position: 6
      name: Protect secrets
      text: Back up before updates, and remove subscription URLs, credentials, keys, and logs before sharing.
head:
  - - link
    - rel: canonical
      href: https://clash.md/guide/config/best-practice
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/config/best-practice
---

# Configuration best practices

<MrsGuidance />

You don't need to understand every setting before you start. Get a
configuration you trust running first, then adjust it as you go.

## Begin with a trusted configuration

If you already have a subscription URL or a mihomo configuration file, start
here:

1. Add a configuration you trust.
2. Use **Rule Mode** and let its policy groups pick routes day to day.
3. After you first connect, check that DNS, rule matches, and the actual exit
   route look right.
4. Back up before changes or updates. When asking for help in public, hide your
   subscription URL, username, password, and keys.

Got a subscription from your provider? Just add it to Clash; by default Clash
uses its nodes with Default Rules. There's no need to stack an "optimization
template" on top.

Each community template below is a **complete configuration** that takes your
subscription in as a node source, so don't paste one into another
configuration. Use them, or the [minimal template](#prefer-a-minimal-template-when-you-maintain-it-yourself)
further down, when you want to manage your own rules or combine nodes from
several providers.

## Choose one of three community templates

All three use the same DNS and mainland-China direct rules. They differ only in
how many providers they take and how the policy groups are organized. No
subscription URL is filled in.

| Template | Sources | Best for | Download |
| --- | ---: | --- | --- |
| Regional, single provider | 1 | Picking routes by region, such as the US, Singapore, Hong Kong, Japan, Taiwan, or Europe | <a href="/configs/region-single-provider.yaml" download>Download YAML</a> |
| Regional, dual provider | 2 | A main and a backup provider, switching automatically within a region when one goes down | <a href="/configs/region-dual-provider.yaml" download>Download YAML</a> |
| Per-service, single provider | 1 | Letting YouTube, Netflix, GPT, Telegram, and other services each take their own route | <a href="/configs/service-single-provider.yaml" download>Download YAML</a> |

New to YAML? Start with **regional, single provider**. Move to the
dual-provider version only if you really have two subscriptions, and to the
per-service version only if different services really need different routes.
The comments inside the files are in Chinese.

::: warning These are community templates
They were shared publicly by community members. Clash doesn't endorse the
third-party DNS services, icons, rule sets, or subscription providers they use.
Remote content can change, and results vary with your provider, self-hosted
nodes, network, and system. Back up your current configuration first, and only
add a subscription URL you chose and trust.
:::

::: tip DNS test looks wrong after switching configurations?
Make sure Clash is connected. Then go to **More › DNS Query** and tap
**Flush DNS Cache**, then **Flush Fake-IP Cache**. Keep the current
configuration running and run the DNS leak test again.

Skip this and leftovers from your old configuration can throw off the test,
especially right after switching. Both buttons only work while Clash is
connected.
:::

Leave fields such as `mixed-port`, `tun`, and `external-controller` as they are.
Don't turn on `allow-lan` or open the controller to your local network, or
other devices on that network can connect in. See
[security boundaries](/guide/config/security).

## First use, step by step

::: tip Only one provider, and just want to get going?
You don't need a template. Copy the subscription link from your provider, tap + at the top right of Clash's **Profiles** page, choose **Paste Link**, then tap the paste button next to the field. On Mac, paste it into the **Add Profile** card.
:::

To use a template from the table, follow these five steps:

1. Download the `.yaml` file you need from the table. Don't copy pieces
   from a browser preview.
2. On Clash's **Profiles** page, tap + at the top right, choose **Import File**,
   and pick the file you downloaded, usually in the **Downloads** folder. On Mac, import it from the **Add Profile** card.
3. Add the subscription link from your provider:
   - iPhone and iPad: go back to **Profiles**, tap ⓘ next to the file, and scroll down. Open **Proxy Providers › Primary-VPS**, then tap **Link**, the row below **Type**. Paste the link and tap **Save**.
   - Mac: click its row, open **Proxy Providers › Primary-VPS**, paste into **Link**, and press Return.

   For the dual-provider file, open `Backup-VPS` too and add your second provider's link the same way.
4. Go back to the list. On iPhone and iPad, a node count under the name means the
   link works. If the file has no checkmark, tap it. Then tap **START** on **Home**. The first
   connection downloads nodes, rule sets, and icons, so it takes a little longer
   than usual.
5. Open **Proxies** (on iPhone and iPad, it's on **Home**) to make sure your nodes are there, then check DNS, rule
   matches, and the actual exit route. No nodes at all? Make sure you pasted the
   whole link, then check the status of your proxy providers and rule sets
   instead of reconnecting over and over.

If you prefer editing the source, open **Edit Source** and paste the link between
the quotation marks after `url`. Keep the quotation marks, or part of the link
can get cut off.

A subscription URL is usually as sensitive as a password: anyone who has it can
use your data. Delete the whole URL before you share a screenshot, post in a
group, file an issue, or send your configuration to anyone.

## How the templates route traffic

In short: mainland-China traffic goes direct, everything else goes through the
proxy. Rules are checked from top to bottom, and the first match wins:

1. Local and private-network addresses go direct.
2. Apple Push gets its own group that can switch routes automatically. GitHub
   and the overseas services the template lists follow the template's choices.
3. Anything matching the advertising and privacy lists is refused.
4. Mainland-China sites and IPs go direct.
5. Everything else goes to `PROXY-Gate` and through the proxy.

The goal is to keep mainland-China traffic direct **as much as possible**, not
every single time. A new mainland site may go through the proxy until the rule
lists catch up.

Behind the templates sit roughly 200,000 rules, by the community publisher's
estimate. More rules don't mean more accurate routing, so trust what Clash's
match records actually show.

## Choosing policy groups

- `PROXY-Gate`: traffic without its own group goes out here. Set it to `DIRECT`
  and all that traffic goes direct, so don't treat it as a "fix my connection"
  switch.
- `Apple Push`: handles push notifications, separately from `PROXY-Gate`. It
  picks between the proxy and `DIRECT` automatically, but some push problems
  won't show up in its tests.
- Regional Auto groups such as `US-Auto` and `SG-Auto`: they test that region's
  nodes regularly and pick one automatically, rather than sticking to one
  server. Nodes whose names don't include a region the template recognizes
  won't show up in them.
- `Global-Manual`, or `Primary-Manual` and `Backup-Manual` in the dual-provider
  version: pick a node here to stick with it. The dual-provider regional
  Fallback groups go down the list of regional groups and switch to the next
  working one when one fails.
- YouTube, Netflix, GPT, Telegram, and the other groups in the per-service
  template are independent. Set GPT to `US-Auto` and Netflix to `SG-Auto`, and
  changing `PROXY-Gate` later won't touch them. To pin a service to one node,
  choose that node under `PROXY-Gate → Global-Manual`, then set the service to
  `PROXY-Gate`.

## DNS, WebRTC, and self-hosted VPS nodes

The community publisher tested with eight different providers and saw no DNS or
WebRTC leaks, and the policy groups all worked. That's a result from their
devices, networks, nodes, and test methods—**not a guarantee for yours**.
Test again whenever you change networks, nodes, browsers, or DNS.

Take extra care with a self-hosted VPS. If your server uses a domain name, the
DNS that looks it up, and the answer it gets, can change unexpectedly. If that
happens:

1. Stop using the community template and make sure your VPS's original, simpler
   configuration connects reliably.
2. Don't add more public DNS servers and hope for the best. Find out which DNS
   server looks up your server's domain, then add one precise rule for it that
   you trust.
3. Test on Wi-Fi and cellular separately, and recheck DNS, WebRTC, and the
   actual exit route after switching nodes.
4. If you still can't tell how DNS is being routed, stay on your original
   configuration or the minimal template below. Don't run sensitive traffic
   through these templates.

Using a template means trusting the services it relies on: third-party DNS,
rule sets from GitHub and clash.md, and policy-group icons from CDNs. To see
the exact addresses, open the YAML before you import it.

## Prefer a minimal template when you maintain it yourself

If you don't need regional groups, per-service routes, or roughly 200,000
remote rules, this smaller template is easier to read, troubleshoot, and keep
up to date.

```yaml
# General
mode: rule
log-level: warning
ipv6: true
unified-delay: true
tcp-concurrent: true

# Remember the nodes you pick and the Fake-IP mappings
profile:
  store-selected: true
  store-fake-ip: true

# DNS: use Fake IP, except for local network and .local names
dns:
  enable: true
  ipv6: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  use-hosts: true
  fake-ip-filter:
    - "+.lan"
    - "+.local"

# Node sources: your provider's subscription URL, or a link to a complete
# mihomo configuration
proxy-providers:
  provider-a:
    type: http
    url: "https://example.com/profile-a.yaml"
    path: ./providers/provider-a.yaml
    interval: 21600
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 600
      lazy: true
    override:
      additional-prefix: "[A] "

  provider-b:
    type: http
    url: "https://example.com/profile-b.yaml"
    path: ./providers/provider-b.yaml
    interval: 21600
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 600
      lazy: true
    override:
      additional-prefix: "[B] "

  provider-c:
    type: http
    url: "https://example.com/profile-c.yaml"
    path: ./providers/provider-c.yaml
    interval: 21600
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 600
      lazy: true
    override:
      additional-prefix: "[C] "

proxy-groups:
  # Everyday entry point: pick a node yourself or leave it to AUTO.
  - name: PROXY
    type: select
    proxies:
      - AUTO
      - DIRECT
    use:
      - provider-a
      - provider-b
      - provider-c

  # Tests nodes regularly and picks the one with the lowest latency.
  - name: AUTO
    type: url-test
    use:
      - provider-a
      - provider-b
      - provider-c
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50

rules:
  # Keep private networks direct and send everything else to PROXY.
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR6,fc00::/7,DIRECT,no-resolve
  - MATCH,PROXY
```

## Make it yours {#adapt-it-deliberately}

- Replace the three example URLs with subscription URLs, or links to complete
  mihomo configurations, that you trust. Need fewer than three? Remove the
  extras, along with their names in both `use` lists.
- Give each node source its own name and `path`, or they'll overwrite each
  other. Prefixes are optional; they keep nodes with the same name apart.
- Keep `type: http`. Don't change it to `file`.
- With `lazy: true`, not every node is tested right after import. That's
  expected.
- Health checks send real requests. If the example address doesn't load for
  you, swap in a small file or a `generate_204` address that your network and
  nodes can reach reliably.
- Add custom DNS only when you need it. A DNS service can see which sites you
  look up, so pick one you trust that works on your current network.
- For automatic selection, use `url-test`, `fallback`, or `load-balance`.
  `relay` no longer works.
- `warning` is enough for everyday logs. Switch to `info` while you track down a
  problem, then switch back.
- Don't copy `allow-lan`, local ports, listeners, external controllers, or
  certificate-check bypasses from other configurations. They make your device
  easier to attack. See [security boundaries](/guide/config/security).

## What you can leave out: TUN and controllers {#why-tun-and-controllers-are-absent-from-the-minimal-template}

The client takes care of the virtual network interface, routes, DNS hijacking,
file paths, and caches. That's why the minimal template has no mixed ports,
`allow-lan`, external controller, TUN device name, strict process mode, or
custom geodata download URLs, and you don't need to add them.

Routing by process name, path, or UID only works on Mac. On iPhone, iPad, and
Apple TV, use domain, IP, port, or network-type rules instead.

## Check before saving

- The YAML is valid and imports cleanly, and every node and group name matches
  the rules exactly.
- A final catch-all rule closes the list, such as `MATCH,PROXY`.
- No real subscription URL or password appears in a public repository,
  screenshot, or issue.
- Nothing on iPhone, iPad, or Apple TV depends on process rules.

When you want to go further, see the [complete field reference](/guide/config/).
