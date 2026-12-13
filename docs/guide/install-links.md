---
title: One-tap import for providers
description: "Add an \"Add to Clash\" button to your provider dashboard: the hako://install-config link format, the rules parameter, a URL-encoding example, the confirmation people see, and which versions support it."
keywords:
  - Clash one-tap import
  - hako://install-config
  - clash://install-config
  - provider dashboard
  - import subscription to Clash
---

# One-tap import for providers

Put an “Add to Clash” button on your dashboard. One tap opens Clash, the person
confirms, and their subscription is added. No copying and pasting.

## Link format

```text
hako://install-config?rules=<rule scheme>&url=<encoded subscription URL>
```

::: tip Versions
`hako://` import works on iPhone and iPad from 1.0.21 (248) and on Mac from
1.0.21 (203). For earlier versions, use `clash://install-config`. See
[Supported versions](#supported-versions) for when each feature arrived.
:::

| Parameter | Required | What it does |
| --- | --- | --- |
| `url` | Yes | The subscription URL, URL-encoded as a whole. It must be a full address with a scheme and host, such as `https://…`. |
| `rules` | No | Which rules to use after import: `default`, `lazy`, or `original`. |

The three `rules` values:

| Value | Name in Clash | What happens |
| --- | --- | --- |
| `default` | Default Rules | Takes only the nodes from your subscription and uses Clash's default rules. |
| `lazy` | Lazy Rules | Takes only the nodes from your subscription and uses Clash's Lazy Rules. |
| `original` | Original | Runs the whole configuration your subscription returns, with your nodes and your rules. |

::: tip Providers: use original
If your subscription returns a complete configuration you've set up (nodes,
policy groups, and rules), add `rules=original` so people run exactly what you
built. If the subscription has no rules, Clash falls back to Default Rules and
says: “This link asked to run as the original configuration, but its content
has no rules of its own. Default Rules are used instead.”
:::

- Leave out `rules`, or send a value Clash doesn't know (a typo, an empty
  value), and it's treated as if it weren't there. The link still imports and
  nothing errors.
- If the subscription is already in Clash, tapping an import link again
  doesn't change its rule scheme. Clash tells them the profile URL is already
  in the Profile Center and its rule scheme stays as it was.
- Values aren't case-sensitive. If a parameter appears twice, the first one
  wins.

## Full example

Subscription URL:

```text
https://example.com/sub?token=xxx
```

Encoded:

```text
https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dxxx
```

The finished import link (with Original):

```text
hako://install-config?rules=original&url=https%3A%2F%2Fexample.com%2Fsub%3Ftoken%3Dxxx
```

Building it in your dashboard's front end takes one line:

```js
const link = 'hako://install-config?rules=original&url=' + encodeURIComponent(subscribeUrl)
```

::: warning Always encode url
Subscription URLs have their own `?`, `&`, and `=`. If you don't encode them,
everything after the first `&` is read as a parameter of the import link
itself, and Clash gets a cut-off subscription URL.
:::

## What people see when they tap it

Clash never imports silently. It asks first:

- Title: **Add this profile URL?**
- Message: “An install link wants to add a profile URL to Clash.” If the link
  has `rules`, the next line reads “Rule scheme: Original”. Last comes the
  full subscription URL, with the `token` shown as is.
- Nothing is imported until they tap **Add**. **Don't Add** does nothing.

It works the same way on iPhone, iPad, and Mac. Apple TV can't import from
links.

People can also copy the import link and paste it into **Add Profile** in
Clash, or scan it as a QR code. The rule scheme from `rules` is already
selected for them.

## Supported versions

| Feature | iPhone and iPad | Mac |
| --- | --- | --- |
| `hako://install-config` import | 1.0.21 (248) and later | 1.0.21 (203) and later |
| `rules` parameter | 1.0.15 (190) and later | 1.0.17 (151) and later |
| `install-module` module links | 1.0.13 (131) and later | 1.0.15 (98) and later |

Earlier versions don't know `rules`. They simply ignore it, and the
subscription still imports.

The App Store version doesn't support `hako://` yet. Until it's updated, keep
your `clash://install-config` button and put the two side by side. Once the App
Store version is updated, `hako://` alone is enough.

## How it differs from clash://

`hako://install-config` takes exactly the same parameters as
`clash://install-config`, and both understand `rules`. `clash://`,
`clashmeta://`, and `flclash://` links keep working.

The difference: other proxy apps use `clash://` and the like too. If someone
has another one installed, their device may open the link in that app instead.
`hako://` is Clash's own, so a tap opens Clash.

When you add `rules` to a `clash://` link, put it before `url`, as every
example on this page does. Some apps read everything after `url=` as the
subscription URL, so a `rules` placed after it ends up inside the subscription
address.

## One-tap install for modules

Modules use a link of their own:

```text
hako://install-module?url=<encoded module link>
```

`clash://install-module` works too. Opening it only fills in **Add Module**;
nothing is installed until the person taps **Add**. To write a module, see
[Modules and HTTPS decryption](/guide/modules).

## Does your dashboard pick the format by User-Agent?

The `User-Agent` Clash sends when downloading a subscription starts the same way
as mihomo's, so serve the mihomo YAML. The full format is in
[How Clash identifies itself when downloading](/guide/compatibility#how-remote-requests-identify-clash).
