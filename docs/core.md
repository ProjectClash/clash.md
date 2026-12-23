---
layout: doc
title: Clash Core for Apple devices
description: Clash Core is the fully open-source proxy core behind Clash, built on mihomo and tuned for Apple devices, with SDK releases, build details, and measurements on real Apple hardware.
keywords:
  - Clash Core
  - mihomo Apple core
  - NetworkExtension proxy core
  - open-source network core
  - Clash Core xcframework
jsonLd:
  "@context": https://schema.org
  "@graph":
    - "@type": WebPage
      "@id": https://clash.md/core#webpage
      url: https://clash.md/core
      name: Clash Core for Apple devices
      description: Clash Core is the fully open-source proxy core behind Clash, built on mihomo and tuned for Apple devices, with SDK releases, build details, and measurements on real Apple hardware.
      inLanguage: en-US
      isPartOf:
        "@id": https://clash.md/#website
      mainEntity:
        "@id": https://clash.md/#core
      publisher:
        "@id": https://clash.md/#organization
      primaryImageOfPage:
        "@type": ImageObject
        contentUrl: https://clash.md/brand/clash-app-icon.svg
    - "@type": SoftwareSourceCode
      "@id": https://clash.md/#core
      name: Clash Core
      description: The fully open-source, mihomo-based proxy core behind Clash for Apple devices, tuned for Apple NetworkExtension and published with versioned SDK releases.
      url: https://clash.md/core
      image: https://clash.md/brand/clash-app-icon.svg
      codeRepository: https://github.com/ProjectClash/Clash
      sameAs: https://github.com/ProjectClash/Clash
      license: https://www.gnu.org/licenses/gpl-3.0.html
      programmingLanguage: Go
      runtimePlatform:
        - iOS
        - iPadOS
        - macOS
        - tvOS
      isBasedOn: https://github.com/MetaCubeX/mihomo
      isPartOf:
        "@id": https://clash.md/#app
      publisher:
        "@id": https://clash.md/#organization
      inLanguage: en-US
sidebar: false
aside: false
outline: false
pageClass: core-product-page
---

<section class="core-hero">
  <div class="core-hero-copy">
    <p class="product-eyebrow">Clash Core · Built on mihomo</p>
    <h1><span>Speed you can measure.</span><span>Code you can read.</span></h1>
    <p class="core-hero-lede">Clash Core is the core that does the real work inside the Clash app: it handles every connection, every DNS lookup, and every rule. Built on the proven mihomo and tuned for Apple devices, it's fast and easy on memory. Your traffic is handled on your own device, the speed numbers come from real hardware, and the complete source code is public for anyone to check.</p>
    <div class="product-actions">
      <a class="product-action product-action--primary" href="https://github.com/ProjectClash/Clash/releases/tag/v1.19.35-clash.2" target="_blank" rel="noopener noreferrer">Download the latest SDK</a>
      <a class="product-action product-action--secondary" href="https://github.com/ProjectClash/Clash" target="_blank" rel="noopener noreferrer">View source code</a>
    </div>
  </div>
  <div class="core-release-panel" aria-label="Latest Clash Core SDK and its upstream core">
    <img class="core-logo" src="/brand/clash-app-icon.svg" alt="Clash Core logo" width="256" height="256">
    <p>Latest SDK</p>
    <strong><a href="https://github.com/ProjectClash/Clash/releases/tag/v1.19.35-clash.2" target="_blank" rel="noopener noreferrer">v1.19.35-clash.2</a></strong>
    <div class="core-public-release"><span>Upstream core</span><a href="https://github.com/MetaCubeX/mihomo/releases/tag/v1.19.35" target="_blank" rel="noopener noreferrer">mihomo 1.19.35 ↗</a></div>
    <div class="core-platform-chips"><span>iOS</span><span>iPadOS</span><span>macOS</span><span>tvOS</span></div>
  </div>
</section>

<section class="core-section core-benchmarks" aria-labelledby="core-benchmarks-title">
  <div class="core-bench-light" aria-hidden="true"><span class="core-bench-curtain"></span><span class="core-bench-beam"></span></div>
  <div class="core-section-heading core-section-heading--light core-bench-heading">
    <p class="section-kicker">Measured on Mac, iPhone, iPad, and Apple TV</p>
    <p class="core-bench-figure" aria-hidden="true"><span>10</span><small>Gbit/s</small></p>
    <h2 id="core-benchmarks-title">Mac, iPhone, and iPad download<br>at over 10 Gbit/s on a single connection.</h2>
  </div>
  <ol class="core-bench-bars" aria-label="Single-connection download and upload speed by device">
    <li style="--v: 14.16"><span class="core-bench-device">Mac mini (M4 Pro)</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>14.16</strong> Gbit/s</span><small>11.58 Gbit/s up</small></span></li>
    <li style="--v: 12.29"><span class="core-bench-device">iPhone 17 Pro Max</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>12.29</strong> Gbit/s</span><small>9.55 Gbit/s up</small></span></li>
    <li style="--v: 11.00"><span class="core-bench-device">iPad Pro (M2)</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>11.00</strong> Gbit/s</span><small>8.62 Gbit/s up</small></span></li>
    <li style="--v: 8.32"><span class="core-bench-device">Apple TV 4K</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>8.32</strong> Gbit/s</span><small>6.62 Gbit/s up</small></span></li>
  </ol>
  <p class="core-benchmark-note">This is how fast the core itself can go, not your internet speed: the whole test stays on the device and never touches an outside network. Your real-world speed depends on your network and node. On iPad, memory stays under 14 MiB during the test.</p>
</section>

<section class="core-section core-story" aria-labelledby="core-story-title">
  <div class="core-section-heading">
    <p class="section-kicker">The heart of Clash</p>
    <h2 id="core-story-title">All your traffic runs through it.<br>So you should be able to check it.</h2>
    <p>The client keeps things simple. The core does the real work: your connections, DNS, and rules. Don't take our word for what it does and doesn't do. The code is fully open source, so anyone can check.</p>
  </div>
  <div class="core-principle-grid">
    <article>
      <span>01</span>
      <h3>No private APIs</h3>
      <p>The core runs in the system's own extension for VPN apps. No private APIs, ever.</p>
    </article>
    <article>
      <span>02</span>
      <h3>Control stays on-device</h3>
      <p>By default, status, traffic, connections, and logs stay on this device, for the app's eyes only. Other devices on your network can get in only if you set <strong>External Controller</strong> to <strong>Local Network</strong>, and even then the link is encrypted and needs a secret key.</p>
    </article>
    <article>
      <span>03</span>
      <h3>Downloads only what you asked for</h3>
      <p>The client downloads and saves your profiles. The core only downloads what your configuration asks for, such as rule sets and geo data. Nothing else.</p>
    </article>
  </div>
</section>

<section class="core-section core-trust" aria-labelledby="core-trust-title">
  <div class="core-section-heading">
    <p class="section-kicker">Open source · independently reviewable</p>
    <h2 id="core-trust-title">You can measure the speed.<br>You should be able to check the security, too.</h2>
    <p>Clash Core tracks stable mihomo releases and is open source under GPL-3.0. Its source code, build details, and SDK releases are all public at ProjectClash/Clash. The latest, v1.19.35-clash.2, is based on mihomo 1.19.35. The core's version number is separate from the client's App Store version, so don't expect them to match.</p>
  </div>
  <div class="core-release-facts">
    <article><span>Latest SDK</span><strong>v1.19.35-clash.2</strong><p>Complete source and build artifacts are on GitHub</p></article>
    <article><span>Upstream core</span><strong>mihomo 1.19.35</strong><p>Follows stable mihomo releases</p></article>
    <article><span>Apple platforms</span><strong>5 environments</strong><p>iOS device and simulator, macOS, tvOS device and simulator</p></article>
  </div>
</section>

<section class="core-section core-capabilities" aria-labelledby="core-capabilities-title">
  <div class="core-section-heading">
    <p class="section-kicker">Proven under the hood</p>
    <h2 id="core-capabilities-title">The Clash features you know,<br>now on your Apple devices.</h2>
  </div>
  <div class="core-capability-grid">
    <article><span>Protocols</span><h3>Works with the protocols you already use</h3><p>Shadowsocks, VMess, VLESS, Trojan, Snell, Hysteria2, TUIC, WireGuard, AnyTLS, NaiveProxy, SSH, and more. The common ones all connect.</p></article>
    <article><span>DNS</span><h3>DNS follows your rules too</h3><p>Encrypted DNS over DoH, DoT, or DoQ, a different DNS server for each domain if you want one, and fake-IP too.</p></article>
    <article><span>Routing</span><h3>Direct when it should be direct</h3><p>Route by domain, IP, region, or rule set, and combine several conditions into one rule.</p></article>
    <article><span>Policy groups</span><h3>Fastest node, automatic failover</h3><p>Automatically use the node with the lowest latency and switch when one goes down, or pick by hand. You can also spread traffic across several nodes and keep node lists updated from a remote source.</p></article>
    <article><span>Local control</span><h3>See what’s happening, live</h3><p>Check status, traffic, connections, and logs, pick nodes, run latency tests, and close connections, all with a tap in the app. On a Mac, you can also drive it from Terminal with <a href="/guide/clash-cli">clash-cli</a>.</p></article>
    <article><span>Platform differences</span><h3>Route by app on a Mac</h3><p>On a Mac, rules can route by app (process name, executable path, or UID). On iPhone, iPad, and Apple TV, the system doesn’t allow it, so rules there can’t match by app.</p></article>
  </div>
</section>

<section class="core-cta" aria-labelledby="core-cta-title">
  <p class="section-kicker">Don’t take our word for it</p>
  <h2 id="core-cta-title">Want the code? Read it.</h2>
  <p>The code, SDK releases, and security info are all public on GitHub. Check whatever you like. No permission needed.</p>
  <div class="core-cta-links">
    <a href="https://github.com/ProjectClash/Clash" target="_blank" rel="noopener noreferrer">View source code ↗</a>
    <a href="https://github.com/ProjectClash/Clash/releases" target="_blank" rel="noopener noreferrer">View SDK releases ↗</a>
    <a href="https://github.com/ProjectClash/Clash/security" target="_blank" rel="noopener noreferrer">Repository security ↗</a>
  </div>
</section>
