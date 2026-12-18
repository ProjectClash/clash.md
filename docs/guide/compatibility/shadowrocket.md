---
title: Is Clash compatible with Shadowrocket?
description: How to move Shadowrocket remote profiles, QR codes, node parameters, rules, and module needs to Clash for iOS.
head:
  - - link
    - rel: canonical
      href: https://clash.md/guide/compatibility/shadowrocket
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/shadowrocket
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Can I use a Shadowrocket remote profile in Clash?","acceptedAnswer":{"@type":"Answer","text":"Yes. Add the subscription URL from Shadowrocket to Clash. The mihomo format and Base64 node lists both work. If it won''t add, switch Download Identity to FlClash or Clash Verge and try again."}},{"@type":"Question","name":"How do I use ss:// and other Shadowrocket node parameters in Clash?","acceptedAnswer":{"@type":"Answer","text":"Paste node links and Base64 node lists into Add Profile (+) › Use Custom Nodes › File › Paste YAML text (on Mac, the second step is Add Source) to create a profile. To add one to an existing profile, paste it into that profile''s Custom Nodes. A QR code for a subscription URL can be scanned straight in."}},{"@type":"Question","name":"How do I move Shadowrocket rules and modules?","acceptedAnswer":{"@type":"Answer","text":"Modules install into Clash Modules from a pasted link. Rules need to be set up again with Clash rules."}}]}'
---

# Is Clash compatible with Shadowrocket?

**Your subscriptions, common nodes, and modules all keep working.**

The subscription URL you use in Shadowrocket works in Clash as is, whether it
serves the mihomo format or a Base64 node list. When the protocol and settings
match, the same server connects just like before.

## How do I import a Shadowrocket remote profile?

1. Copy the subscription URL you're using in Shadowrocket.
2. In Clash, choose **Add Profile** and paste it in.
3. Update the profile and check that your nodes and policy groups are there.
4. If it won't add, switch **Download Identity** to FlClash or Clash Verge and
   try again ([where to find it](/guide/compatibility#how-remote-requests-identify-clash)).
5. Test latency, pick a node, and connect.

## How to use share links and QR codes

- **Subscription QR codes, `sub://` codes, and `shadowrocket://add/` subscription
  links**: scan them in Clash or paste them into **Add Profile**.
- **Node links** such as `ss://`, `ssr://`, `vmess://`, `vless://`, `trojan://`,
  `hysteria2://`, `tuic://`, or `anytls://`, **and Base64 node lists**: paste
  them into **Add Profile (+) › Use Custom Nodes › File › Paste YAML text** (on Mac, the second step is **Add Source**) to create a profile. Nodes Clash
  can't use are skipped. To add one to an existing profile, paste it into that
  profile's **Custom Nodes**, one at a time.

## Can I import a Shadowrocket export? {#conf}

Yes. The nodes in the `.conf` come in, with Default Rules:

- **iPhone and iPad**: go to **Add Profile (+) › Use Custom Nodes › File ›
  Choose Clash YAML File** and pick the `.conf`. Skip **Import File**; you may
  not be able to pick it there.
- **Mac**: open the `.conf` in TextEdit, select all, and copy. Then go to **Add Profile (+)
  › Add Source › File** and click **Paste** next to **Paste YAML text**.

Good to know:

- Shadowrocket's groups and rules don't come with it. Set them up again in
  Clash.
- vless, hysteria2, tuic, and wireguard nodes don't import. Use those nodes'
  share links instead.
- A `.conf` with only rules and no nodes can't be imported.

## How do I import Shadowrocket modules?

Shadowrocket modules (`.module` or `.sgmodule`) install directly into Clash
[Modules](/guide/modules): on the **Modules** page, choose **Add Module** and
paste the module link.

- **What works**: rules, rewrites, local mappings, scripts, hostnames for HTTPS
  decryption (`[MITM]`), and panels.
- **What's skipped**: lines that add nodes or policy groups, plus DNS scripts,
  rule scripts, and certificate replacements. **Skipped** in module details
  says why.
- Anything that needs HTTPS decryption starts working once the certificate is
  installed and trusted.

Modules work on iPhone and iPad from 1.0.13 and on Mac from 1.0.15. Apple TV
doesn't support them.

## What to set up again in Clash {#what-to-recreate-in-clash}

- routing rules, rebuilt as Clash rules;
- node groups and scenarios, arranged the way you like;
- backups, handled by Clash's own profile management and backup.

## Add a node by hand {#use-standalone-node-parameters}

If a share link won't work, look up the node's server, port, authentication,
TLS, and transport settings in Shadowrocket, then fill them in with the node
editor in Clash.

## Can I keep using the same server?

Yes, as long as Clash supports the protocol and the protocol version, transport,
TLS, authentication, and other settings all match.

Return to the [compatibility overview](/guide/compatibility), or see [all supported protocols](/guide/protocols).
