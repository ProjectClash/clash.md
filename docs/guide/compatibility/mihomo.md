---
title: Clash compatibility with mihomo, Clash Verge Rev, FlClash, Clash Nyanpasu, ClashMi and OpenClash
description: Migrate mihomo YAML, profile URLs, nodes, and rules from Clash Verge Rev, FlClash, Clash Nyanpasu, ClashMi, OpenClash, or ShellCrash to Clash for iPhone and iPad.
head:
  - - link
    - rel: canonical
      href: https://clash.md/guide/compatibility/mihomo
  - - link
    - rel: alternate
      hreflang: zh-CN
      href: https://clash.md/zh/guide/compatibility/mihomo
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Which mihomo client configurations work with Clash?","acceptedAnswer":{"@type":"Answer","text":"Standard configuration files and subscription URLs from mihomo clients such as Clash Verge Rev, FlClash, Clash Nyanpasu, ClashMi, OpenClash, and ShellCrash all work in Clash. Import the configuration file and your nodes, policy groups, and rules all come along. Add the subscription URL and Clash uses its nodes with Default Rules; to use its own policy groups and rules, open the profile and choose Original Configuration under Rule Scheme."}},{"@type":"Question","name":"Can I use a Clash Verge Rev profile URL in Clash for iOS?","acceptedAnswer":{"@type":"Answer","text":"Yes. Add the same subscription URL to Clash. If it won''t add, switch Download Identity to FlClash or Clash Verge and try again."}},{"@type":"Question","name":"How do I use an OpenClash configuration in Clash for iOS?","acceptedAnswer":{"@type":"Answer","text":"Import the standard mihomo configuration file directly, then set up any rules and settings you need in Clash. OpenWrt plugin settings stay on the router."}}]}'
---

# Full compatibility with mihomo clients

The configuration files and subscription URLs you use in mihomo clients such as
Clash Verge Rev or FlClash work in Clash, so there's no re-entering servers one
by one.

- **Import the configuration file**: your nodes, policy groups, and rules all
  come along.
- **Add the subscription URL**: Clash uses its nodes with Default Rules. To use
  its own policy groups and rules, open the profile and choose **Original
  Configuration** under **Rule Scheme**. On Apple TV, set **Rules** to
  **Profile's own rules**.

Desktop settings such as the system proxy, the TUN switch, and system routes
don't always have a direct match. See [TUN configuration](/guide/config/inbound).

## Popular mihomo clients

| Client | Common platforms | Moving to Clash |
| --- | --- | --- |
| [Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev) | Windows, macOS, Linux | Import your configuration file, or add the same subscription URL |
| [FlClash](https://github.com/concord-net/FlClash) | Windows, macOS, Linux, Android | Import your configuration file, or add the same subscription URL |
| [Clash Nyanpasu](https://github.com/libnyanpasu/clash-nyanpasu) | Windows, macOS, Linux | Import your configuration file, or add the same subscription URL |
| [ClashMi](https://github.com/KaringX/clashmi) | iOS, macOS, Android, Windows, Linux | Import your configuration file, or add the same subscription URL |
| [OpenClash](https://github.com/vernesong/OpenClash) | OpenWrt | Import the standard mihomo configuration file; plugin settings stay in OpenWrt |
| [ShellCrash](https://github.com/juewuy/ShellCrash) | Routers and shell environments | Import the standard mihomo configuration file; installation and service settings stay where they are |

For more, see the mihomo documentation's
[list of third-party tools and clients](https://wiki.metacubex.one/startup/client/client/).

## What moves directly?

With an imported file, or a subscription set to **Original Configuration**, all
of these come along:

- nodes and proxy providers;
- policy groups and their latency tests;
- rules and rule providers;
- DNS and the other settings Clash supports.

## What works differently {#connect-platform-settings}

- Themes, window layouts, shortcuts, launch at login, backups, and router
  plugins belong to the original client and don't travel with the
  configuration. Set them up again in Clash if you need them; what's available
  depends on your device.
- `tun.enable: false` in a configuration won't turn off Clash's tunnel or switch
  it to a proxy-port-only mode. Settings made for Linux or Android have no
  effect on Apple devices. See the [TUN field reference](/guide/config/inbound#fields).
- If your client builds its final configuration with Merge, Mixin, overrides, or
  scripts, export the finished configuration file, or just use the original
  subscription URL.

## Fastest migration path

1. Find the subscription URL you're using in your current client.
2. In Clash, choose **Add Profile** and paste it in.
3. If it won't add, switch **Download Identity** to FlClash or Clash Verge and
   try again ([where to find it](/guide/compatibility#how-remote-requests-identify-clash)).
4. Update the profile and check that your nodes are there.
5. Test latency, pick a node, and connect.

## On iPhone and iPad {#apple-platform-differences}

Desktop rules that route by process or app need to become rules by domain, IP,
or rule set on iPhone and iPad. Router interfaces, transparent proxying, and
firewall settings stay on the router.

Return to the [compatibility overview](/guide/compatibility).
