---
title: Is Clash compatible with Stash?
description: How to move Stash Clash YAML, remote profiles, nodes, overrides, scripts, and rules to Clash for iOS.
head:
  - - link
    - rel: canonical
      href: https://clash.md/guide/compatibility/stash
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/stash
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Can a Stash configuration be used in Clash?","acceptedAnswer":{"@type":"Answer","text":"Standard Clash or mihomo configuration files import directly. Stash overrides install as modules from a pasted link, with HTTPS decryption, rewrites, and scripts all working."}},{"@type":"Question","name":"Can I use a Stash remote profile in Clash?","acceptedAnswer":{"@type":"Answer","text":"Yes, as long as the subscription URL serves a standard Clash or mihomo configuration. Add the same URL to Clash. If it won''t add, switch Download Identity to FlClash or Clash Verge and try again."}}]}'
---

# Is Clash compatible with Stash?

**Standard Clash / mihomo configurations and subscription URLs work in Clash.**

If what you use in Stash is a standard Clash or mihomo configuration:

- **Import the configuration file**: your nodes, policy groups, and rules all
  come along.
- **Add the subscription URL**: Clash uses its nodes with Default Rules. To use
  its own policy groups and rules, open the profile and choose **Original
  Configuration** under **Rule Scheme**. On Apple TV, set **Rules** to
  **Profile's own rules**.

Overrides install as modules.

## What moves directly?

With an imported file, or a subscription set to **Original Configuration**, all
of these come along:

- nodes, proxy providers, and rule providers;
- policy groups, latency tests, and routing rules;
- DNS and the other settings both apps support.

## Fastest migration path

1. Copy the subscription URL your current Stash configuration uses.
2. In Clash, choose **Add Profile** and paste it in.
3. Using a local YAML file in Stash? Import the file into Clash, or send it with
   the system share sheet.
4. Update the profile and check that your nodes are there.
5. If it won't add, switch **Download Identity** to FlClash or Clash Verge and
   try again ([where to find it](/guide/compatibility#how-remote-requests-identify-clash)).

## What to set up again in Clash {#recreate-stash-features-in-clash}

- overrides: install them as modules, as described below;
- groups that switch by Wi-Fi network (`ssid-policy`): rewrite them as
  [SSID rules](/guide/config/rules#route-by-ssid);
- on-demand behavior, sync, remote control, and app preferences: set them up
  in Clash the way you like.

## How do I import Stash overrides?

Override files (`.stoverride`) install directly into Clash
[Modules](/guide/modules): on the **Modules** page, choose **Add Module** and paste
the override link.

- **What works**: rules and rule providers; HTTPS decryption, rewrites, and
  scripts under `http`; scheduled scripts; DNS and hosts. Tiles become panels
  in module details.
- **What's skipped**: nodes an override adds under `proxies`. Put those in the
  configuration itself.
- Settings such as `dns.enhanced-mode` that conflict with Clash's own settings
  follow Clash.

If Stash builds your configuration from several overrides, add each one as its
own module.

Modules work on iPhone and iPad from 1.0.13 and on Mac from 1.0.15. Apple TV
doesn't support them.

## Can I keep using the same server?

Yes. When both apps use the same standard node configuration, the same server
connects directly.

Return to the [compatibility overview](/guide/compatibility).
