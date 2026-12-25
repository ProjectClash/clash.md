---
layout: doc
title: Clash Core для устройств Apple
description: Clash Core — прокси-ядро с полностью открытым кодом, на котором работает Clash. Основано на mihomo и настроено для устройств Apple. Выпуски SDK, сведения о сборке и замеры на реальных устройствах Apple.
keywords:
  - Clash Core
  - ядро mihomo для Apple
  - прокси-ядро NetworkExtension
  - сетевое ядро с открытым кодом
  - Clash Core xcframework
jsonLd:
  "@context": https://schema.org
  "@graph":
    - "@type": WebPage
      "@id": https://clash.md/ru/core#webpage
      url: https://clash.md/ru/core
      name: Clash Core для устройств Apple
      description: Clash Core — прокси-ядро с полностью открытым кодом, на котором работает Clash. Основано на mihomo и настроено для устройств Apple. Выпуски SDK, сведения о сборке и замеры на реальных устройствах Apple.
      inLanguage: ru-RU
      isPartOf:
        "@id": https://clash.md/#website
      mainEntity:
        "@id": https://clash.md/ru/#core
      publisher:
        "@id": https://clash.md/#organization
      primaryImageOfPage:
        "@type": ImageObject
        contentUrl: https://clash.md/brand/clash-app-icon.svg
    - "@type": SoftwareSourceCode
      "@id": https://clash.md/ru/#core
      name: Clash Core
      description: Прокси-ядро Clash для устройств Apple с полностью открытым кодом. Основано на mihomo, настроено для Apple NetworkExtension, выпускается в виде SDK с номерами версий.
      url: https://clash.md/ru/core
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
      inLanguage: ru-RU
sidebar: false
aside: false
outline: false
pageClass: core-product-page
---

<section class="core-hero">
  <div class="core-hero-copy">
    <p class="product-eyebrow">Clash Core · На основе mihomo</p>
    <h1><span>Скорость в цифрах.</span><span>Код на виду.</span></h1>
    <p class="core-hero-lede">Clash Core — ядро, которое делает в приложении Clash всю настоящую работу: обрабатывает каждое соединение, каждый DNS-запрос и каждое правило. В его основе — проверенный mihomo, настроенный для устройств Apple: работает быстро, памяти занимает мало. Трафик обрабатывается прямо на вашем устройстве, скорость измерена на реальных устройствах, а весь исходный код открыт — проверить может каждый.</p>
    <div class="product-actions">
      <a class="product-action product-action--primary" href="https://github.com/ProjectClash/Clash/releases/tag/v1.19.35-clash.2" target="_blank" rel="noopener noreferrer">Скачать последний SDK</a>
      <a class="product-action product-action--secondary" href="https://github.com/ProjectClash/Clash" target="_blank" rel="noopener noreferrer">Исходный код</a>
    </div>
  </div>
  <div class="core-release-panel" aria-label="Последний SDK Clash Core и исходное ядро, на котором он основан">
    <img class="core-logo" src="/brand/clash-app-icon.svg" alt="Логотип Clash Core" width="256" height="256">
    <p>Последний SDK</p>
    <strong><a href="https://github.com/ProjectClash/Clash/releases/tag/v1.19.35-clash.2" target="_blank" rel="noopener noreferrer">v1.19.35-clash.2</a></strong>
    <div class="core-public-release"><span>Исходное ядро</span><a href="https://github.com/MetaCubeX/mihomo/releases/tag/v1.19.35" target="_blank" rel="noopener noreferrer">mihomo 1.19.35 ↗</a></div>
    <div class="core-platform-chips"><span>iOS</span><span>iPadOS</span><span>macOS</span><span>tvOS</span></div>
  </div>
</section>

<section class="core-section core-benchmarks" aria-labelledby="core-benchmarks-title">
  <div class="core-bench-light" aria-hidden="true"><span class="core-bench-curtain"></span><span class="core-bench-beam"></span></div>
  <div class="core-section-heading core-section-heading--light core-bench-heading">
    <p class="section-kicker">Измерено на Mac, iPhone, iPad и Apple TV</p>
    <p class="core-bench-figure" aria-hidden="true"><span>10</span><small>Гбит/с</small></p>
    <h2 id="core-benchmarks-title">Mac, iPhone и iPad: загрузка<br>быстрее 10 Гбит/с в одном соединении.</h2>
  </div>
  <ol class="core-bench-bars" aria-label="Скорость загрузки и отправки в одном соединении по устройствам">
    <li style="--v: 14.16"><span class="core-bench-device">Mac mini (M4 Pro)</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>14,16</strong> Гбит/с</span><small>отправка 11,58 Гбит/с</small></span></li>
    <li style="--v: 12.29"><span class="core-bench-device">iPhone 17 Pro Max</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>12,29</strong> Гбит/с</span><small>отправка 9,55 Гбит/с</small></span></li>
    <li style="--v: 11.00"><span class="core-bench-device">iPad Pro (M2)</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>11,00</strong> Гбит/с</span><small>отправка 8,62 Гбит/с</small></span></li>
    <li style="--v: 8.32"><span class="core-bench-device">Apple TV 4K</span><span class="core-bench-track" aria-hidden="true"><span></span></span><span class="core-bench-value"><span><strong>8,32</strong> Гбит/с</span><small>отправка 6,62 Гбит/с</small></span></li>
  </ol>
  <p class="core-benchmark-note">Это предел самого ядра, а не скорость вашего интернета: весь тест идет на устройстве и во внешнюю сеть не выходит. Реальная скорость зависит от вашей сети и узла. На iPad ядро во время теста занимает меньше 14 МиБ памяти.</p>
</section>

<section class="core-section core-story" aria-labelledby="core-story-title">
  <div class="core-section-heading">
    <p class="section-kicker">Сердце Clash</p>
    <h2 id="core-story-title">Весь трафик идет через него.<br>И у вас есть право его проверить.</h2>
    <p>Клиент отвечает за удобство. Настоящую работу делает ядро: соединения, DNS и правила. Не верьте нам на слово, что оно делает и чего не делает. Код полностью открыт, проверить может каждый.</p>
  </div>
  <div class="core-principle-grid">
    <article>
      <span>01</span>
      <h3>Без закрытых API</h3>
      <p>Ядро работает в системном расширении, которое Apple предусмотрела для VPN-приложений. Никаких закрытых API.</p>
    </article>
    <article>
      <span>02</span>
      <h3>Управление — на устройстве</h3>
      <p>По умолчанию состояние, трафик, соединения и журнал остаются на этом устройстве и видны только приложению. Другие устройства в вашей сети получат доступ, только если выбрать для параметра <strong>Внешний контроллер</strong> значение <strong>Локальная сеть</strong>. И даже тогда соединение зашифровано, а для входа нужен секретный ключ.</p>
    </article>
    <article>
      <span>03</span>
      <h3>Загружает только нужное вам</h3>
      <p>Профили загружает и хранит клиент. Ядро загружает только то, что указано в вашей конфигурации, например наборы правил и геоданные. Больше ничего.</p>
    </article>
  </div>
</section>

<section class="core-section core-trust" aria-labelledby="core-trust-title">
  <div class="core-section-heading">
    <p class="section-kicker">Открытый код · независимая проверка</p>
    <h2 id="core-trust-title">Скорость можно измерить.<br>Безопасность — проверить.</h2>
    <p>Clash Core следует за стабильными выпусками mihomo, код открыт по лицензии GPL-3.0. Исходный код, сведения о сборке и выпуски SDK опубликованы в ProjectClash/Clash. Последний выпуск, v1.19.35-clash.2, основан на mihomo 1.19.35. У ядра своя нумерация версий, у клиента в App Store — своя, так что совпадать они не должны.</p>
  </div>
  <div class="core-release-facts">
    <article><span>Последний SDK</span><strong>v1.19.35-clash.2</strong><p>Весь исходный код и готовые сборки — на GitHub</p></article>
    <article><span>Исходное ядро</span><strong>mihomo 1.19.35</strong><p>Следует за стабильными выпусками mihomo</p></article>
    <article><span>Платформы Apple</span><strong>5 сред</strong><p>iOS: устройство и симулятор, macOS, tvOS: устройство и симулятор</p></article>
  </div>
</section>

<section class="core-section core-capabilities" aria-labelledby="core-capabilities-title">
  <div class="core-section-heading">
    <p class="section-kicker">Проверено делом</p>
    <h2 id="core-capabilities-title">Знакомые функции Clash.<br>Теперь на устройствах Apple.</h2>
  </div>
  <div class="core-capability-grid">
    <article><span>Протоколы</span><h3>Работает с вашими протоколами</h3><p>Shadowsocks, VMess, VLESS, Trojan, Snell, Hysteria2, TUIC, WireGuard, AnyTLS, NaiveProxy, SSH и другие. Все распространенные подключаются.</p></article>
    <article><span>DNS</span><h3>DNS тоже по вашим правилам</h3><p>Шифрованный DNS через DoH, DoT или DoQ, при желании — отдельный DNS-сервер для каждого домена. И fake-IP тоже.</p></article>
    <article><span>Маршрутизация</span><h3>Напрямую — когда нужно напрямую</h3><p>Маршрут по домену, IP, региону или набору правил. Несколько условий можно объединить в одно правило.</p></article>
    <article><span>Группы прокси</span><h3>Быстрый узел и автозамена</h3><p>Clash сам берет узел с наименьшей задержкой и переключается, если тот перестал отвечать. Можно выбрать и вручную, распределить трафик между несколькими узлами или обновлять списки узлов из удаленного источника.</p></article>
    <article><span>Локальное управление</span><h3>Все видно в реальном времени</h3><p>Состояние, трафик, соединения и журнал, выбор узлов, проверка задержки, закрытие соединений — все в приложении, в одно касание. На Mac ядром можно управлять и из Терминала — с помощью <a href="/ru/guide/clash-cli">clash-cli</a>.</p></article>
    <article><span>Различия платформ</span><h3>На Mac — правила для приложений</h3><p>На Mac правила могут учитывать приложение (имя процесса, путь к исполняемому файлу или UID). На iPhone, iPad и Apple TV система этого не позволяет, поэтому там правила по приложениям не работают.</p></article>
  </div>
</section>

<section class="core-cta" aria-labelledby="core-cta-title">
  <p class="section-kicker">Не верьте на слово</p>
  <h2 id="core-cta-title">Нужен код? Читайте.</h2>
  <p>Код, выпуски SDK и сведения о безопасности открыты на GitHub. Проверяйте что угодно. Разрешения не нужно.</p>
  <div class="core-cta-links">
    <a href="https://github.com/ProjectClash/Clash" target="_blank" rel="noopener noreferrer">Исходный код ↗</a>
    <a href="https://github.com/ProjectClash/Clash/releases" target="_blank" rel="noopener noreferrer">Выпуски SDK ↗</a>
    <a href="https://github.com/ProjectClash/Clash/security" target="_blank" rel="noopener noreferrer">Безопасность репозитория ↗</a>
  </div>
</section>
