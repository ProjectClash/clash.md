---
title: Set up a proxy chain
description: Send a residential IP out through one of your provider's nodes. Create a proxy chain in Clash in three steps, then check External IP on Home to see it working.
keywords:
  - Clash proxy chain
  - dialer proxy
  - dialer-proxy
  - residential IP
  - chained proxy
---

# Set up a proxy chain

A proxy chain sends one node's traffic through another node first.
The usual case: your residential IP is slow or unreliable on its own, so you route it through one of your provider's nodes.
Websites see your residential IP, and the provider's node keeps the connection fast and steady.

```text
Your device → Entry node (provider) → Exit node (residential IP) → Website
```

::: info Requirements
Clash 1.0.19 or later on iPhone, iPad, or Mac. You can't create a proxy chain on Apple TV.
:::

## Add your exit node first

Does the profile you're using run as **Original**? Imported configuration files usually do. Skip these steps and go to [If your profile runs as Original](#if-your-profile-runs-as-original).

If your provider's subscription is already in Clash, you have your entry node. Add the exit node (your residential IP) yourself:

1. Go to **Proxies** and tap + in the top-right corner.
2. If you have a link such as `socks5://` or `vless://`, paste it. If you only have an address, port, username, and password, tap **New Node** and fill them in. On Mac, click + and choose **Add from a Share Link…** or **New Node…**.

## Three steps

### 1. Create a proxy chain

Go to **Proxies**, tap + in the top-right corner, and choose **New Proxy Chain**.
On Mac, click + in the top-right corner of **Proxies** and choose **New Proxy Chain…**.

<figure class="guide-steps">
  <img src="/screenshots/guide/chain-1a-en.webp" alt="The Proxies page, with + in the top-right corner" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/chain-1b-en.webp" alt="New Proxy Chain in Add Nodes" width="681" height="940" loading="lazy">
  <span>Tap + on Proxies</span>
  <span>Choose New Proxy Chain</span>
</figure>

### 2. Pick both ends

For **Entry Node**, pick your provider's node. For **Exit Node**, pick your residential IP. Tap **Done** (on Mac, **Add**).
You can leave the name blank. Clash names the chain "entry → exit" for you.

If Clash asks whether to add the nodes from another source too, tap **Add**.

::: tip Can't pick your residential IP under Exit Node?
You can only pick nodes in your node library, and not ones that already have a dialer proxy.

- If you already set a dialer proxy on it, it's already a chain. Just pick it in a policy group.
- If you added it inside a profile that runs as Original, use the steps in [If your profile runs as Original](#if-your-profile-runs-as-original) instead.
:::

<figure class="guide-steps">
  <img src="/screenshots/guide/chain-2a-en.webp" alt="New Proxy Chain with the entry node picked, choosing the exit node" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/chain-2b-en.webp" alt="Both nodes picked, with Done in the top-right corner" width="681" height="940" loading="lazy">
  <span>Entry: provider node. Exit: residential IP</span>
  <span>With both picked, tap Done</span>
</figure>

### 3. Use the chain

Back on **Proxies**, tap the chain in a policy group, just like any other node.
Once you're connected, check **External IP** on Home. If it shows your residential IP, you're set.

<figure class="guide-steps">
  <img src="/screenshots/guide/chain-3a-en.webp" alt="The proxy chain selected in a policy group" width="681" height="940" loading="lazy">
  <svg viewBox="0 0 10 18" aria-hidden="true"><path d="M2 2l6 7-6 7"/></svg>
  <img src="/screenshots/guide/chain-3b-en.webp" alt="Home while connected, with External IP showing the residential IP" width="681" height="940" loading="lazy">
  <span>Tap the chain in a policy group</span>
  <span>External IP now shows your residential IP</span>
</figure>

When your provider's subscription updates, the chain keeps working as long as the entry node's name stays the same. If the node is renamed or removed, Clash tells you; just pick another one.

## Choosing the nodes

- For the entry node, pick a fast, stable node from your provider. The chain's latency is both hops added together, so an entry node close to your residential IP is usually faster.
- SOCKS5, HTTP, Shadowsocks, and Trojan make the most reliable exit nodes. UDP-based protocols such as Hysteria2, TUIC, and WireGuard, and anything disguised with Reality or ShadowTLS, often fail as exit nodes. That's the mihomo documentation's advice.

## Why not Tunnels?

**Tunnels** forward a port on your device to an address. They don't chain proxies.
mihomo has also deprecated `relay` groups. Chains use a dialer proxy (`dialer-proxy`) instead.
If an old profile still has a `relay` group, Clash asks you to sort it out under **Proxy Chains**.

## If your profile runs as Original

When a profile runs as **Original**, set a dialer proxy on the exit node directly.

Haven't added the exit node yet? Go to **Proxies**, tap +, choose **New Node**, and fill it in. On Mac, click + and choose **New Node…**, then click **New Node** on the page that opens.

1. Tap **Profiles** at the bottom, then tap ⓘ next to the profile.
2. Tap **Proxies**, then the node.
3. Under **Routing**, tap **Dialer Proxy**, pick a node or group, and tap **Save**.

On iPad, open **Profiles** in the sidebar. On Mac, click **Profiles** in the sidebar, click the profile name, then open **Proxies**.
If the profile came from a subscription, it stops updating after you change it.

## In YAML

Put `dialer-proxy` on the exit node, set to the name of the entry node or group:

```yaml
proxies:
  - name: Residential IP
    type: socks5
    server: residential.example.com
    port: 1080
    username: YOUR_USER
    password: YOUR_PASSWORD
    dialer-proxy: Provider node
```

For the full details, see [Chaining with dialer-proxy](/guide/config/outbound/dialer-proxy).
