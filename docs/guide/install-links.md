---
title: One-tap import for providers
description: "Put an \"Add to Clash\" button on your provider dashboard so people can add their subscription in one tap. How to write the link, which rules to pick, and which versions support it."
keywords:
  - Clash one-tap import
  - hako://install-config
  - clash://install-config
  - provider dashboard
  - import subscription to Clash
---

# One-tap import for providers

Put an “Add to Clash” button on your dashboard. One tap, one confirmation, and
the subscription is added. No copying and pasting.

## How to write the import link

```text
hako://install-config?rules=<rule scheme>&url=<encoded subscription URL>
```

::: tip Versions
Works on iPhone and iPad from 1.0.21 (248), and on Mac from 1.0.21 (203).
For earlier versions, use `clash://install-config`. See
[Supported versions](#supported-versions).
:::

| Parameter | Required? | What to put in it |
| --- | --- | --- |
| `url` | Yes | Your subscription URL, encoded. See the [full example](#full-example). |
| `rules` | No | Which rules to use after import: `default`, `lazy`, or `original`. |

| `rules` value | Shown in Clash as | What people get |
| --- | --- | --- |
| `default` | Default Rules | Your nodes, with Clash's own rules and DNS |
| `lazy` | Lazy Rules | Your nodes, with Clash's Lazy Rules and DNS |
| `original` | Original | Your whole configuration, with your nodes, DNS, and rules unchanged |

::: tip Providers: use original
With `original`, people get exactly the setup you built: your nodes, DNS, and
rules, all as you set them.

With Default Rules or Lazy Rules, the DNS and rules in your configuration don't
apply, and some nodes may not connect.

If the subscription has no rules, Clash switches to Default Rules on its own
and lets the person know.
:::

- Leave out `rules` or get it wrong, and the subscription still imports, with
  no error.
- Tapping the link again for a subscription that's already imported won't
  change its rules.

## Full example

Subscription URL:

```text
https://example.com/sub?token=xxx
```

Encoded:

```text
https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dxxx
```

Import link (using Original):

```text
hako://install-config?rules=original&url=https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dxxx
```

If your dashboard uses JavaScript, it takes one line:

```js
const link = 'hako://install-config?rules=original&url=' + encodeURIComponent(subscribeUrl)
```

::: warning Always encode the subscription URL
If you don't, the subscription may not import.
:::

## What people see when they tap it

Clash asks first and shows the subscription URL, plus the rule scheme if the
link has `rules`. Nothing is imported until they tap **Add**. **Don't Add** does nothing.

It works the same way on iPhone, iPad, and Mac. Apple TV can't import from
links.

People can also paste the import link into **Add Profile** in Clash or scan it
as a QR code. The rules from `rules` are picked for them either way.

## Supported versions

| Feature | iPhone and iPad | Mac |
| --- | --- | --- |
| Import with a `hako://` link | 1.0.21 (248) and later | 1.0.21 (203) and later |
| Choose rules with `rules` | 1.0.15 (190) and later | 1.0.17 (151) and later |
| One-tap module install | 1.0.13 (131) and later | 1.0.15 (98) and later |

Earlier versions ignore `rules`, and the subscription still imports.

The App Store version doesn't support `hako://` yet. Until it's updated, keep
your `clash://install-config` button and put the two side by side. Once the App
Store version is updated, `hako://` alone is enough.

## How it differs from clash://

A `hako://` link opens Clash. A `clash://` link may open in another proxy app
if the person has one installed.

Apart from how they start, the two links are written the same way. Older
`clash://`, `clashmeta://`, and `flclash://` links keep working.

If you add `rules` to a `clash://` link, put it before `url`, as every example
on this page does. Otherwise the subscription URL may get mangled when the
link opens in another app.

## One-tap install for modules

```text
hako://install-module?url=<encoded module link>
```

Starting it with `clash://` works too. People open it, confirm, and the module
is installed. To learn how to write a module, see
[Modules and HTTPS decryption](/guide/modules).

## Does your dashboard send different formats to different apps?

Send Clash the mihomo format. For the name Clash gives when downloading (its
User-Agent), see
[How Clash identifies itself when downloading](/guide/compatibility#how-remote-requests-identify-clash).
