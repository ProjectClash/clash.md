---
title: Tailscale
---

# Tailscale

This outbound has Clash join your Tailnet as a device, so it does not use ordinary server and port fields. Device authorization and route permissions must also be granted by the control service.

## Complete example {#example}

This is a minimal working configuration: one Tailscale node, one group, and two rules that send Tailnet names and addresses to it. Replace `auth-key`; you can rename `ts` and `TAILNET` as long as the references match.

```yaml
proxies:
  - name: ts
    type: tailscale
    hostname: my-iphone
    auth-key: YOUR_TAILSCALE_AUTH_KEY # omit to sign in on the web, see below
    udp: true
    # control-url: https://your-control-server # for a self-hosted control server

proxy-groups:
  - name: TAILNET
    type: select
    proxies: [ts]

rules:
  - DOMAIN-SUFFIX,ts.net,TAILNET
  - IP-CIDR,100.64.0.0/10,TAILNET,no-resolve
  - MATCH,DIRECT
```

- Keep both rules. With only `IP-CIDR`, connections that arrive with a domain
  name, such as MagicDNS names, do not reach this node.
- `MATCH,DIRECT` is just the example's fallback. When merging into an existing
  configuration, put the first two rules ahead of your own rules.

## Join the Tailnet {#join}

- Generate the `auth-key` in the Tailscale admin console under **Settings › Keys**.
- If device approval is on for your Tailnet, approve this device in the admin
  console before it can carry traffic.
- The node does not come online when the configuration loads: Clash joins the
  Tailnet when the first connection reaches it, or the first time it resolves a
  name through it. Joining takes about ten seconds, and the first one or two
  requests may time out meanwhile; just retry.
- After setting it up, open a 100.x address in your Tailnet through it once, then
  look for the device in the admin console.

### Without an auth-key: sign in on the web {#login-link}

Don't want to deal with keys? Leave out `auth-key` and sign in once in your
browser. On iPhone, iPad, and Mac, starting with version 1.0.22:

1. Connect Clash, open **Proxies**, and test the latency of this Tailscale node.
2. Stay on the page for a moment; it can take about half a minute. When **Sign In**
   appears beside the node, choose it and sign in in your browser.
3. Come back to Clash. Once you see **Signed in to Tailscale**, you're set. Clash
   remembers it, so you normally won't have to sign in again.

::: tip Signed in, but the latency test still fails?
That's normal for a node without an `exit-node`: it reaches only your Tailnet, not
the public internet, and the latency test needs the internet. Once the **Sign In**
button is gone, you're signed in. Just open a device in your Tailnet.
:::

**If you see “Change Node Before Signing In”**, your traffic may be going through this
very node, which isn't signed in yet. Choose **Change Node**, pick a node that
works, then come back and choose **Sign In**. Switch back once you're signed in.

**If Sign In never appears:**

- The node has to be in a policy group. A node named only in a rule, and in no
  group, doesn't get the button.
- If you signed in before and it has expired, stop Clash, start it again, and test
  the latency once more.

#### Apple TV, and version 1.0.21 or earlier

There's no Sign In button; the login link is in the log. When the first connection
reaches the node, you'll see a line like this:

```text
[Tailscale](ts) To start this tsnet server, restart with TS_AUTHKEY set, or go to: https://login.tailscale.com/a/…
```

Open the link in a browser and sign in. About ten seconds later the node connects
on its own, with no restart. With a self-hosted control server, the link is
`<control-url>/register/…`. `log-level` in the configuration must be `info` for the
line to appear; at `warning` or higher it is hidden.

Until you sign in, connections through the node time out.

## Where the device identity is kept {#state-dir}

The device's Tailnet identity is kept in the `state-dir` folder, so it stays the
same device after a restart. By default this is a `tailscale` folder in the
configuration directory; to set your own, a relative path is enough and lands in
the configuration directory.

With `ephemeral` on, the device joins as an ephemeral node, and Tailscale removes
it from the Tailnet after it goes offline.

## Disconnect when idle {#idle}

Only visit your Tailnet now and then? Starting with version 1.0.23, the node can
disconnect by itself once you're done, instead of staying connected until you stop
Clash. Add `idle-session-timeout` to the node, in seconds:

```yaml
proxies:
  - name: ts
    type: tailscale
    hostname: my-iphone
    auth-key: YOUR_TAILSCALE_AUTH_KEY
    udp: true
    idle-session-timeout: 300 # disconnect after 5 idle minutes
```

Your sign-in is kept. The next time you open something in your Tailnet, the node
reconnects by itself as the same device, at the same address.

- The shortest time is 60 seconds; anything lower counts as 60. Write a plain
  number: with `5m`, the configuration won't load.
- Leave it out and the node stays connected, as before.
- On iPhone, iPad, and Mac, you can also set **Idle Disconnect** in the node editor.
- The first request after a break is a little slower, by about three seconds on
  networks that block UDP.
- While it is disconnected, other devices in your Tailnet can't reach this one.

**When to leave it out:**

- The node is in a group that tests by itself, such as `url-test` or `fallback`.
  Every test counts as use, so the node either never disconnects or reconnects for
  each test.
- The device is ephemeral. With `ephemeral: true` the setting does nothing. With an
  ephemeral `auth-key`, Tailscale may remove the device while it is disconnected,
  and you would have to sign in again.

## Resolve names through Tailscale {#dns}

A DNS server can be written as `tailscale://node-name`, or `ts://node-name` for
short, to resolve through that Tailscale node. The node name is the `name` in
`proxies`; `tailscale://` without a node name fails with
`missing Tailscale proxy name`.

### Reach MagicDNS names {#magicdns}

Use the full MagicDNS name, `machine-name.<tailnet>.ts.net`; the short machine
name alone does not resolve. By DNS mode:

- **fake-ip (recommended)**: the `DOMAIN-SUFFIX,ts.net` rule above is enough. You
  need no `nameserver-policy` and no `fake-ip-filter` entry; the node resolves
  the name with the Tailnet's DNS itself.
- **redir-host**: also add this `nameserver-policy`:

  ```yaml
  dns:
    nameserver-policy:
      "+.ts.net": tailscale://ts
  ```

- **fake-ip, alternative**: adding `+.ts.net` to `fake-ip-filter` together with
  the `nameserver-policy` above also works.

What does not work: in fake-ip mode, only the `nameserver-policy`, with neither a
`fake-ip-filter` entry nor a `ts.net` domain rule. Connections then fall through
to the fallback rule, go direct, and time out.

## Reach the internet through an exit node {#exit-node}

Add `exit-node` to the node, then send the traffic you want on the public internet
to it with rules (for example, point `MATCH` at `TAILNET`). That traffic then
leaves through the exit device in your Tailnet. `exit-node` takes the machine
name, the Tailnet address (100.x), or the full MagicDNS name:

```yaml
proxies:
  - name: ts
    type: tailscale
    hostname: my-iphone
    auth-key: YOUR_TAILSCALE_AUTH_KEY
    udp: true
    exit-node: 100.64.0.10
```

- That device must offer itself as an exit node in Tailscale and be approved in
  the admin console. If it isn't, the configuration still loads with only a
  warning in the log, `set exit node failed: … is not advertising an exit node`;
  Tailnet access works as usual, and internet access through it times out.
- The exit node is set only when the node starts. If that device offers or is
  approved as an exit node later, reload the configuration or restart Clash.
- Names reached through the exit node are resolved by the Tailnet's DNS, not by
  Clash's DNS settings.
- An exit node does not forward its own local network to you; that is what
  subnet routes are for.

## Protocol fields

| Field | How to configure it |
| --- | --- |
| `hostname` | Device name shown in the Tailnet. |
| `auth-key` | Authorization key for joining the Tailnet, generated under **Settings › Keys** in the Tailscale admin console; omit it to [sign in on the web](#login-link). |
| `control-url` | Set for a custom control server; omit for ordinary Tailscale. |
| `udp` | Whether UDP traffic also goes through this node. |
| `accept-routes` | Accept subnet routes advertised in the Tailnet. |
| `exit-node` | Exit node, as a machine name, Tailnet address, or full MagicDNS name. See [above](#exit-node). |
| `exit-node-allow-lan-access` | Whether the local network stays directly reachable while an exit node is in use. |
| `state-dir` | Folder that keeps the device identity; defaults to a `tailscale` folder in the configuration directory. See [above](#state-dir). |
| `ephemeral` | Join as an ephemeral device, which Tailscale removes after it goes offline. |
| `idle-session-timeout` | Seconds without use before the node disconnects, at least 60; omit to stay connected. From version 1.0.23. See [above](#idle). |

[Groups and rules](../proxies#complete-configuration) · [Common fields](../proxies#common-fields) · [TLS](./tls) · [Transports](./transport)

Reference: [mihomo](https://wiki.metacubex.one/config/proxies/tailscale/).
