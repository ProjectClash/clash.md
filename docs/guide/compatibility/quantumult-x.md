---
title: Is Clash compatible with Quantumult X?
description: How to move Quantumult X remote profiles, nodes, policies, rewrites, and filtering needs to Clash for iOS.
head:
  - - link
    - rel: canonical
      href: https://clash.md/guide/compatibility/quantumult-x
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/quantumult-x
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How do I move a Quantumult X configuration to Clash?","acceptedAnswer":{"@type":"Answer","text":"The easiest route is a subscription URL from your provider that serves the mihomo format. Single nodes can be pasted as share links or added by hand. Local rewrite, filter, and task snippets install as modules from a pasted link; routing rules need to be set up again in Clash."}},{"@type":"Question","name":"Can I use a Quantumult X remote profile in Clash?","acceptedAnswer":{"@type":"Answer","text":"Yes, if your provider can serve the mihomo format. To add a single node, go to Proxies, tap + in the top-right corner, and paste its link, or add it by hand in the node editor."}}]}'
---

# Is Clash compatible with Quantumult X?

**Common nodes keep working, rewrites, filters, and tasks install as modules, and routing rules need to be set up again in Clash.**

Quantumult X has its own [configuration syntax](https://github.com/crossutility/Quantumult-X/blob/master/sample.conf).
When you move over, bring your nodes in through a subscription URL or add them
by hand, install local rewrite, filter, and task snippets as modules, and
rebuild your routing with Clash rules.

## What can be reused?

- subscription URLs that serve the mihomo format or a Base64 node list;
- node links such as `ss://`, `ssr://`, and `vmess://`: paste them into
  **Add Profile (+) › Use Custom Nodes › File › Paste YAML text** (on Mac, the second step is **Add Source**), or add
  them to the profile you're using, as described below;
- any other server you can add again from its settings in the node editor.

## How to migrate

1. Ask your provider for a subscription URL in the mihomo (Clash) format.
2. Add it in Clash with **Add Profile**. If it won't add, switch your
   **Download Identity** ([where to find it](/guide/compatibility#how-remote-requests-identify-clash)).
3. Paste node links and Base64 node lists into **Add Profile (+) › Use Custom Nodes › File › Paste YAML text** (on Mac, the second step is **Add Source**) to
   create a profile. On iPhone and iPad, if you see a list of nodes first, scroll to
   the bottom, tap **Create Nodes**, then choose **File**. To add one to the
   profile you're using, go to **Proxies**, tap + in the top-right corner, and paste
   the link (on Mac, click + and choose **Add from a Share Link…**).
4. Rebuild your routing with Clash rules.

## How do I import rewrites and tasks?

Resources ending in `.conf` or `.snippet`, or with `[rewrite_local]`, `[mitm]`,
`[filter_local]`, or `[task_local]` sections, install directly into Clash
[Modules](/guide/modules): on the **Modules** page, choose **Add Module** and paste
the link.

- `[rewrite_local]`: redirects, request and response body changes, header
  changes, and scripts all work;
- `[mitm]`: hostnames are added to HTTPS decryption;
- `[filter_local]`: rules work;
- `[task_local]`: entries become scheduled scripts.

Remote resources named by `rewrite_remote` or `filter_remote` aren't fetched
automatically. Add each `rewrite_remote` link as its own module instead; rule
lists from `filter_remote` can't be added. DNS scripts
and certificate replacements are skipped; **Skipped** in module details says
why.

Modules work on iPhone and iPad from 1.0.13 and on Mac from 1.0.15. Apple TV
doesn't support them.

## What to set up again in Clash {#what-to-configure-during-migration}

- routing rules written in Quantumult X's own syntax, rewritten as Clash rules;
- app preferences, to match how you work.

Once the protocol and settings match, the same server connects directly.

Return to the [compatibility overview](/guide/compatibility).
