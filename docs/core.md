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
    <p class="core-hero-lede">Clash Core is the engine inside Clash. It's built on the proven mihomo core and retuned for the tight memory, power, and system limits of Apple's NetworkExtension. It handles your traffic on your device, its speed numbers come from real hardware, and its complete source code is public for anyone to check.</p>
    <div class="product-actions">
      <a class="product-action product-action--primary" href="https://github.com/ProjectClash/Clash/releases/tag/v1.19.34-clash.3" target="_blank" rel="noopener noreferrer">Download the latest SDK</a>
      <a class="product-action product-action--secondary" href="https://github.com/ProjectClash/Clash" target="_blank" rel="noopener noreferrer">View source code</a>
    </div>
  </div>
  <div class="core-release-panel" aria-label="Latest Clash Core SDK and its upstream core">
    <img class="core-logo" src="/brand/clash-app-icon.svg" alt="Clash Core logo" width="256" height="256">
    <p>Latest SDK</p>
    <strong><a href="https://github.com/ProjectClash/Clash/releases/tag/v1.19.34-clash.3" target="_blank" rel="noopener noreferrer">v1.19.34-clash.3</a></strong>
    <div class="core-public-release"><span>Upstream core</span><a href="https://github.com/MetaCubeX/mihomo/releases/tag/v1.19.34" target="_blank" rel="noopener noreferrer">mihomo 1.19.34 ↗</a></div>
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
  <p class="core-benchmark-note">Both ends of the test run on the same device: traffic passes through Clash's tunnel, rules, and proxy node, but not an outside network, so this measures what Clash itself can handle, not your internet speed. On iPad, memory stays under 14 MiB during the test. Actual speeds depend on your network and node.</p>
</section>

<section class="core-section core-story" aria-labelledby="core-story-title">
  <div class="core-section-heading">
    <p class="section-kicker">The heart of Clash</p>
    <h2 id="core-story-title">All your traffic runs through it.<br>So you should be able to check it.</h2>
    <p>The Clash app keeps things simple on the surface. Underneath, Clash Core does the real work: connections, DNS, and rules. You don't have to take our word for what it does and doesn't do. It's all in fully open-source code that anyone can check.</p>
  </div>
  <div class="core-principle-grid">
    <article>
      <span>01</span>
      <h3>No private APIs</h3>
      <p>Clash Core runs inside Apple's NetworkExtension and works directly with the virtual network interface the system creates for the tunnel, the same approach WireGuard and sing-box take. When that isn't possible, it falls back to Apple's public <code>NEPacketTunnelFlow</code> API. No private APIs, ever.</p>
    </article>
    <article>
      <span>02</span>
      <h3>Control stays on-device</h3>
      <p>By default, status, traffic, connections, and logs stay on a private on-device channel that only the app uses. They're reachable from your local network only if you set External Controller to Local Network, and even then the link is encrypted and needs a secret key.</p>
    </article>
    <article>
      <span>03</span>
      <h3>The app manages your profiles</h3>
      <p>The Clash app downloads your profiles from their URLs and saves them, then hands Clash Core a ready-to-run configuration. Clash Core runs it and only downloads what that configuration asks for, such as rule sets and geo data.</p>
    </article>
  </div>
</section>

<section class="core-section core-trust" aria-labelledby="core-trust-title">
  <div class="core-section-heading">
    <p class="section-kicker">Open source · independently reviewable</p>
    <h2 id="core-trust-title">You can measure the speed.<br>You should be able to check the security, too.</h2>
    <p>Clash Core builds on stable mihomo releases and is adapted for Apple NetworkExtension. SDK version numbers are independent of the Clash app's App Store version. Clash Core is licensed under GPL-3.0; its source code, build details, and SDK releases are all public at ProjectClash/Clash. The latest, v1.19.34-clash.3, is based on mihomo 1.19.34.</p>
  </div>
  <div class="core-release-facts">
    <article><span>Latest SDK</span><strong>v1.19.34-clash.3</strong><p>Complete source and build artifacts are on GitHub</p></article>
    <article><span>Upstream core</span><strong>mihomo 1.19.34</strong><p>Follows stable mihomo releases</p></article>
    <article><span>Apple platforms</span><strong>5 slices</strong><p>iOS device and simulator, macOS, tvOS device and simulator</p></article>
  </div>
</section>

<section class="core-section core-capabilities" aria-labelledby="core-capabilities-title">
  <div class="core-section-heading">
    <p class="section-kicker">Proven under the hood</p>
    <h2 id="core-capabilities-title">All the Clash features you know,<br>working within Apple’s limits.</h2>
  </div>
  <div class="core-capability-grid">
    <article><span>Protocols</span><h3>Works with the protocols you already use</h3><p>Shadowsocks, VMess, VLESS, Trojan, Snell, Hysteria2, TUIC, WireGuard, AnyTLS, SSH, and more.</p></article>
    <article><span>DNS</span><h3>DNS follows your rules too</h3><p>DoH, DoT, DoQ, fake-IP, domain sniffing, and per-domain DNS servers.</p></article>
    <article><span>Routing</span><h3>Direct when it should be direct</h3><p>Match by domain, <code>IP-CIDR</code>, <code>GEOIP</code>, <code>GEOSITE</code>, <code>RULE-SET</code>, sub-rules, and logical rules.</p></article>
    <article><span>Policy groups</span><h3>Select, test, and fail over</h3><p><code>select</code>, <code>url-test</code>, <code>fallback</code>, and <code>load-balance</code> groups, plus health checks and remote providers.</p></article>
    <article><span>Local control</span><h3>See what’s happening, live</h3><p>Check status, traffic, connections, proxies, and logs, run latency tests, and close connections, right in the app or from Terminal on a Mac with <a href="/guide/clash-cli">clash-cli</a>.</p></article>
    <article><span>Platform differences</span><h3>macOS adds process rules</h3><p>On a Mac, rules can match by process name, executable path, or UID; code-signing ID and Team ID aren’t currently supported. On iPhone, iPad, and Apple TV, Packet Tunnel doesn’t tell Clash which app or process a connection came from, so rules can’t match by app there.</p></article>
  </div>
</section>

<section class="core-cta" aria-labelledby="core-cta-title">
  <p class="section-kicker">Don’t take our word for it</p>
  <h2 id="core-cta-title">Want the code? Read it.</h2>
  <p>Read the code, follow SDK releases, or check the repository’s security page. You don’t need anyone’s permission to verify Clash Core.</p>
  <div class="core-cta-links">
    <a href="https://github.com/ProjectClash/Clash" target="_blank" rel="noopener noreferrer">View source code ↗</a>
    <a href="https://github.com/ProjectClash/Clash/releases" target="_blank" rel="noopener noreferrer">View SDK releases ↗</a>
    <a href="https://github.com/ProjectClash/Clash/security" target="_blank" rel="noopener noreferrer">Repository security ↗</a>
  </div>
</section>
