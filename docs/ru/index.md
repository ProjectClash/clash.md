---
layout: doc
title: 'Clash: официальное приложение для iPhone, iPad, Mac и Apple TV'
titleTemplate: 'Clash: официальное приложение для iPhone, iPad, Mac и Apple TV'
description: "Официальное приложение Clash в App Store: нативный прокси по правилам для iPhone, iPad, Mac и Apple TV. Полностью открытый код. Полностью бесплатно."
keywords:
  - официальное приложение Clash
  - Clash App Store
  - Clash для устройств Apple
  - Clash iOS
  - Clash macOS
  - Clash tvOS
  - прокси-ядро с открытым кодом
  - клиент mihomo для Apple
jsonLd:
  "@context": https://schema.org
  "@graph":
    - "@type": Organization
      "@id": https://clash.md/#organization
      name: ProjectClash
      url: https://clash.md/
      logo: https://clash.md/brand/clash-app-icon.png
      sameAs:
        - https://github.com/ProjectClash
        - https://t.me/clashbyclash
        - https://x.com/ClashbyClash
    - "@type": WebSite
      "@id": https://clash.md/#website
      url: https://clash.md/
      name: Clash
      alternateName: Clash для iPhone, iPad, Mac и Apple TV
      publisher:
        "@id": https://clash.md/#organization
      about:
        "@id": https://clash.md/#app
      inLanguage:
        - en-US
        - zh-CN
        - ja-JP
        - ru-RU
    - "@type": SoftwareApplication
      "@id": https://clash.md/#app
      name: Clash
      description: "Официальное приложение Clash в App Store: нативный прокси по правилам для iPhone, iPad, Mac и Apple TV. Полностью открытый код. Полностью бесплатно."
      applicationCategory: UtilitiesApplication
      operatingSystem:
        - iOS
        - iPadOS
        - macOS
        - tvOS
      url: https://clash.md/
      downloadUrl: https://apps.apple.com/app/id6794257189
      softwareHelp: https://clash.md/ru/guide/
      image: https://clash.md/og-clash-ru.png
      screenshot:
        - https://clash.md/screenshots/hero/apple-product-lockup-official-light-ru.webp
        - https://clash.md/screenshots/hero/apple-product-lockup-official-dark-ru.webp
      codeRepository:
        - https://github.com/ProjectClash/Clash-Client
        - https://github.com/ProjectClash/Clash
      publisher:
        "@id": https://clash.md/#organization
      inLanguage: ru-RU
sidebar: false
aside: false
outline: false
pageClass: clash-home
---

<section class="product-hero">
  <div class="product-hero-copy">
    <p class="product-eyebrow">Прокси по правилам · на ядре Clash Core</p>
    <h1><span class="product-hero-title-sub"><span class="product-hero-title-sub-part">Классика,</span> <span class="product-hero-title-sub-part">нативная для Apple.</span></span><span class="product-hero-title-main"><span class="product-hero-title-brand">Clash</span><span class="product-hero-title-rest">, <span class="product-hero-title-sub-part">официальное</span> приложение.</span></span></h1>
    <p class="product-lede"><span class="product-lede-hook">Те же профили. Те же правила.</span><span class="product-lede-proof">Полностью открытый код. Полностью бесплатно.</span></p>
    <div class="product-actions">
      <AppStoreBadge locale="ru" />
      <ClashFilm mode="link" />
    </div>
    <p class="product-platform-line">iPhone <span>·</span> iPad <span>·</span> Mac <span>·</span> Apple TV</p>
  </div>
  <div class="product-hero-visual" role="img" aria-label="Clash на Apple TV, Mac, iPad и iPhone">
    <img class="product-device-lockup product-device-lockup--light" src="/screenshots/hero/apple-product-lockup-official-light-ru.webp" alt="" width="3460" height="1300" fetchpriority="high" aria-hidden="true">
    <img class="product-device-lockup product-device-lockup--dark" src="/screenshots/hero/apple-product-lockup-official-dark-ru.webp" alt="" width="3460" height="1300" fetchpriority="high" aria-hidden="true">
  </div>
</section>

<section class="open-source-proof" aria-labelledby="open-source-proof-title">
  <div class="open-source-proof-copy">
    <p class="section-kicker">Верны открытому коду</p>
    <h2 id="open-source-proof-title"><span>Защита приватности</span><span>не строится на слепой вере.</span></h2>
    <p>Через Clash проходят ваши профили, DNS-запросы и каждое соединение. Черным ящиком он быть не должен. Код клиента и ядра полностью открыт. Не верьте на слово, что они делают и чего не делают. Прочитайте код.</p>
  </div>
  <div class="open-source-proof-links">
    <a href="https://github.com/ProjectClash/Clash-Client" target="_blank" rel="noopener noreferrer"><span>Нативный клиент</span><strong>ProjectClash/Clash-Client ↗</strong></a>
    <a href="/ru/core"><span>Ядро, на котором работает Clash</span><strong>Знакомьтесь: Clash Core →</strong></a>
    <a href="/ru/guide/privacy-model"><span>Модель конфиденциальности</span><strong>Чего мы никогда не собираем →</strong></a>
  </div>
</section>

<section class="platform-stage" aria-labelledby="platform-stage-title">
  <div class="platform-stage-heading">
    <p class="section-kicker">Те же профили · Те же правила</p>
    <h2 id="platform-stage-title">Экран другой. Привычки те же.</h2>
    <p>На iPhone, iPad, Mac и Apple TV работает одно и то же ядро, и профили оно читает одни и те же. Меняется только управление, а приложение везде нативное.</p>
  </div>
  <div class="platform-stage-grid">
    <article class="platform-preview platform-preview--mobile">
      <div class="platform-preview-copy">
        <span>iPhone + iPad</span>
        <h3>В дороге</h3>
        <p>Подключайтесь из Пункта управления, «Быстрых команд» или через Siri. А при переходе между Wi-Fi и сотовой сетью Clash может подключаться и отключаться сам.</p>
        <a class="platform-preview-link" href="/ru/platforms/ios">Clash для iPhone + iPad →</a>
      </div>
      <div class="platform-preview-media platform-preview-media--mobile">
        <img class="platform-ipad" src="/screenshots/platforms/ios/ipad-home-ru.webp" alt="Главный экран Clash на iPad" loading="lazy">
        <img class="platform-iphone" src="/screenshots/platforms/ios/iphone-home-ru.webp" alt="Главный экран Clash на iPhone" loading="lazy">
      </div>
    </article>
    <article class="platform-preview platform-preview--mac">
      <div class="platform-preview-copy">
        <span>Mac</span>
        <h3>За столом</h3>
        <p>Подключение, режимы и узлы — прямо в строке меню, от дел отвлекаться не нужно. Браузер и менеджер загрузок могут идти каждый своим маршрутом.</p>
        <a class="platform-preview-link" href="/ru/platforms/macos">Clash для Mac →</a>
      </div>
      <div class="platform-preview-media">
        <img src="/screenshots/platforms/macos/home-ru.webp" alt="Нативное окно Clash на Mac" loading="lazy">
      </div>
    </article>
    <article class="platform-preview platform-preview--tv">
      <div class="platform-preview-copy">
        <span>Apple TV</span>
        <h3>В гостиной</h3>
        <p>Работает прямо на Apple TV, роутер перенастраивать не нужно. Менять маршрут можно пультом Siri Remote, не вставая с дивана.</p>
        <a class="platform-preview-link" href="/ru/platforms/tvos">Clash для Apple TV →</a>
      </div>
      <div class="platform-preview-media">
        <img src="/screenshots/platforms/tvos/home.webp" alt="Clash, созданный для Apple TV и пульта Siri Remote" loading="lazy">
      </div>
    </article>
  </div>
</section>

<ClashGuideInvite />
