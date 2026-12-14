import { defineConfig, type HeadConfig } from 'vitepress'

const siteOrigin = process.env.SITE_ORIGIN ?? 'https://clash.md'
const siteBase = process.env.DOCS_BASE ?? '/'
const publicAsset = (path: string) =>
  `${siteBase}${path.replace(/^\/+/, '')}`

function rewriteSiteUrls(value: unknown): unknown {
  if (typeof value === 'string') {
    return value.replace(/^https:\/\/clash\.md(?=\/|$)/, siteOrigin)
  }
  if (Array.isArray(value)) return value.map(rewriteSiteUrls)
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, rewriteSiteUrls(item)])
    )
  }
  return value
}

function routeFromRelativePath(relativePath: string) {
  const withoutExtension = relativePath.replace(/\.md$/, '')

  if (withoutExtension === 'index') return '/'
  if (withoutExtension.endsWith('/index')) {
    return `/${withoutExtension.slice(0, -'index'.length)}`
  }

  return `/${withoutExtension}`
}

type SiteLocale = 'en' | 'zh' | 'ja'

function routeLocale(route: string): SiteLocale {
  if (route === '/zh/' || route.startsWith('/zh/')) return 'zh'
  if (route === '/ja/' || route.startsWith('/ja/')) return 'ja'
  return 'en'
}

function routeWithoutLocale(route: string): string {
  const locale = routeLocale(route)
  if (locale === 'en') return route

  const stripped = route.slice(locale.length + 1)
  return stripped === '' ? '/' : stripped
}

function routeWithLocale(contentRoute: string, locale: SiteLocale): string {
  if (locale === 'en') return contentRoute
  return contentRoute === '/' ? `/${locale}/` : `/${locale}${contentRoute}`
}

function localeOpenGraphTag(locale: SiteLocale) {
  return locale === 'zh' ? 'zh_CN' : locale === 'ja' ? 'ja_JP' : 'en_US'
}

function hasLink(
  head: HeadConfig[],
  rel: string,
  hreflang?: string
) {
  return head.some(([tag, attrs]) => {
    if (tag !== 'link' || attrs.rel !== rel) return false
    return hreflang === undefined || attrs.hreflang === hreflang
  })
}

export default defineConfig({
  title: 'Clash',
  titleTemplate: ':title · Clash',
  description:
    'The official Clash app for iPhone, iPad, Mac, and Apple TV: a native, rule-based proxy, fully open source and completely free.',
  base: siteBase,
  cleanUrls: true,
  lastUpdated: true,
  appearance: true,
  markdown: {
    config(md) {
      const cjkEnd = /[\p{Script=Han}\u3000-\u303f\uff00-\uff65]$/u
      const cjkStart = /^[\p{Script=Han}\u3000-\u303f\uff00-\uff65]/u

      md.renderer.rules.softbreak = (tokens, index) => {
        const previous = tokens[index - 1]?.content ?? ''
        const next = tokens[index + 1]?.content ?? ''

        return cjkEnd.test(previous) && cjkStart.test(next) ? '' : '\n'
      }
    }
  },
  sitemap: {
    hostname: siteOrigin,
    transformItems(items) {
      return items.filter(({ url }) => url !== '404')
    }
  },
  transformPageData(pageData) {
    if (/^((zh|ja)\/)?guide\/config\//.test(pageData.relativePath)) {
      pageData.frontmatter.pageClass = 'clash-config-page'
      if (!pageData.relativePath.endsWith('/best-practice.md')) {
        pageData.frontmatter.aside = false
      }
    }
    if (Array.isArray(pageData.frontmatter.head)) {
      pageData.frontmatter.head = pageData.frontmatter.head.filter(
        ([tag, attrs]: HeadConfig) =>
          tag !== 'link' ||
          (attrs.rel !== 'canonical' && attrs.rel !== 'alternate')
      )
    }
  },
  transformHead({ pageData, title, description, head }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') {
      return [
        [
          'meta',
          {
            name: 'robots',
            content: 'noindex, nofollow'
          }
        ]
      ]
    }

    const route = routeFromRelativePath(pageData.relativePath)
    const pageLocale = routeLocale(route)
    const isChinese = pageLocale === 'zh'
    const contentRoute = routeWithoutLocale(route)
    const routeInLocale = (locale: SiteLocale) => routeWithLocale(contentRoute, locale)
    const englishRoute = contentRoute
    const canonicalUrl = `${siteOrigin}${route}`
    const englishUrl = `${siteOrigin}${englishRoute}`
    const chineseUrl = `${siteOrigin}${routeInLocale('zh')}`
    const japaneseUrl = `${siteOrigin}${routeInLocale('ja')}`
    // There is no Japanese social image yet, so Japanese pages reuse the
    // English artwork instead of pointing at a file that does not exist.
    const socialImage = `${siteOrigin}/og-clash-${isChinese ? 'zh' : 'en'}.png`
    const socialImageAlt = isChinese
      ? 'Clash 官方网站：还是原来的配置，还是熟悉的规则。Clash 原生运行在 Apple TV、Mac、iPad 与 iPhone 上'
      : pageLocale === 'ja'
        ? 'Clash 公式サイト：いつもの構成、いつものルール。Clash は Apple TV、Mac、iPad、iPhone でネイティブに動作します'
        : 'Clash Official Site: Same profiles. Same rules. Clash running natively on Apple TV, Mac, iPad, and iPhone'
    const openGraphType = englishRoute.startsWith('/guide/')
      ? 'article'
      : 'website'
    const tags: HeadConfig[] = [
      [
        'meta',
        {
          name: 'robots',
          content: 'index, follow, max-image-preview:large'
        }
      ],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:type', content: openGraphType }],
      [
        'meta',
        {
          property: 'og:locale',
          content: localeOpenGraphTag(pageLocale)
        }
      ],
      [
        'meta',
        {
          // VitePress keeps only one meta per property, so name the other
          // primary language rather than repeating og:locale:alternate.
          property: 'og:locale:alternate',
          content: localeOpenGraphTag(pageLocale === 'en' ? 'zh' : 'en')
        }
      ],
      ['meta', { property: 'og:image', content: socialImage }],
      ['meta', { property: 'og:image:secure_url', content: socialImage }],
      ['meta', { property: 'og:image:type', content: 'image/png' }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { property: 'og:image:alt', content: socialImageAlt }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      ['meta', { name: 'twitter:image', content: socialImage }],
      ['meta', { name: 'twitter:image:alt', content: socialImageAlt }]
    ]

    if (pageData.frontmatter.jsonLd) {
      tags.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(rewriteSiteUrls(pageData.frontmatter.jsonLd))
      ])
    }
    if (contentRoute !== '/') {
      const contentParts = contentRoute.split('/').filter(Boolean)
      const breadcrumbItems: Array<Record<string, unknown>> = [
        {
          '@type': 'ListItem',
          position: 1,
          name: isChinese ? '首页' : pageLocale === 'ja' ? 'ホーム' : 'Home',
          item: `${siteOrigin}${routeWithLocale('/', pageLocale)}`
        }
      ]
      let accumulatedRoute = pageLocale === 'en' ? '' : `/${pageLocale}`

      contentParts.forEach((part, index) => {
        accumulatedRoute += `/${part}`
        const isLast = index === contentParts.length - 1

        // Platform detail pages are linked directly from the primary
        // navigation. There is no public /platforms index page, so don't
        // advertise a non-existent intermediate breadcrumb.
        if (part === 'platforms' && !isLast) return

        const name = isLast
          ? pageData.title
          : part === 'guide'
            ? isChinese
              ? '使用指南'
              : pageLocale === 'ja'
                ? 'ガイド'
                : 'Guide'
            : part === 'compatibility'
              ? isChinese
                ? '兼容性说明'
                : pageLocale === 'ja'
                  ? '互換性'
                  : 'Compatibility'
              : part === 'platforms'
                ? isChinese
                  ? '平台'
                  : pageLocale === 'ja'
                    ? 'プラットフォーム'
                    : 'Platforms'
                : part
        const itemRoute =
          part === 'guide' ? `${accumulatedRoute}/` : accumulatedRoute

        breadcrumbItems.push({
          '@type': 'ListItem',
          position: breadcrumbItems.length + 1,
          name,
          item: `${siteOrigin}${itemRoute}`
        })
      })

      tags.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems
        })
      ])
    }

    if (!hasLink(head, 'canonical')) {
      tags.push(['link', { rel: 'canonical', href: canonicalUrl }])
    }
    if (!hasLink(head, 'alternate', 'en-US')) {
      tags.push([
        'link',
        {
          rel: 'alternate',
          hreflang: 'en-US',
          href: englishUrl
        }
      ])
    }
    if (!hasLink(head, 'alternate', 'zh-CN')) {
      tags.push([
        'link',
        {
          rel: 'alternate',
          hreflang: 'zh-CN',
          href: chineseUrl
        }
      ])
    }
    if (!hasLink(head, 'alternate', 'ja-JP')) {
      tags.push([
        'link',
        {
          rel: 'alternate',
          hreflang: 'ja-JP',
          href: japaneseUrl
        }
      ])
    }
    if (!hasLink(head, 'alternate', 'x-default')) {
      tags.push([
        'link',
        {
          rel: 'alternate',
          hreflang: 'x-default',
          href: englishUrl
        }
      ])
    }

    if (pageData.lastUpdated && openGraphType === 'article') {
      tags.push([
        'meta',
        {
          property: 'article:modified_time',
          content: new Date(pageData.lastUpdated).toISOString()
        }
      ])
    }

    return tags
  },
  head: [
    ['meta', { name: 'theme-color', content: '#ffffff' }],
    [
      'script',
      {},
      `(() => {
        const media = window.matchMedia('(prefers-color-scheme: dark)')
        const themeColor = document.querySelector('meta[name="theme-color"]')
        const updateThemeColor = () => {
          themeColor?.setAttribute('content', media.matches ? '#000000' : '#ffffff')
        }
        updateThemeColor()
        media.addEventListener('change', updateThemeColor)
      })()`
    ],
    ['meta', { name: 'color-scheme', content: 'light dark' }],
    ['meta', { property: 'og:site_name', content: 'Clash' }],
    ['link', { rel: 'icon', href: publicAsset('/favicon.ico?v=3'), sizes: 'any' }],
    ['link', { rel: 'icon', href: publicAsset('/favicon.svg?v=3'), type: 'image/svg+xml' }],
    [
      'link',
      {
        rel: 'icon',
        href: publicAsset('/favicon-32x32.png?v=3'),
        type: 'image/png',
        sizes: '32x32'
      }
    ],
    [
      'link',
      {
        rel: 'icon',
        href: publicAsset('/favicon-64x64.png?v=3'),
        type: 'image/png',
        sizes: '64x64'
      }
    ],
    [
      'link',
      {
        rel: 'apple-touch-icon',
        href: publicAsset('/apple-touch-icon.png?v=3'),
        sizes: '180x180'
      }
    ],
    ['link', { rel: 'manifest', href: publicAsset('/site.webmanifest') }]
  ],
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      themeConfig: {
        darkModeSwitchLabel: 'Appearance',
        lightModeSwitchTitle: 'Switch to light mode',
        darkModeSwitchTitle: 'Switch to dark mode',
        nav: [
          { text: 'iOS', link: '/platforms/ios' },
          { text: 'macOS', link: '/platforms/macos' },
          { text: 'tvOS', link: '/platforms/tvos' },
          { text: 'Guide', link: '/guide/', activeMatch: '^/guide/' },
          { text: 'Privacy', link: '/privacy' },
          { text: 'Terms', link: '/terms' },
          {
            text: 'Community',
            items: [
              {
                text: 'Telegram · Official channel',
                link: 'https://t.me/clashbyclash'
              },
              {
                text: 'Telegram · Official group',
                link: 'https://t.me/+t__WNRvjUbk3M2Nl'
              },
              {
                text: 'X · Clash',
                link: 'https://x.com/ClashbyClash'
              },
              {
                text: 'GitHub · Clash app',
                link: 'https://github.com/ProjectClash/Clash-Client'
              },
              {
                text: 'GitHub · Clash Core',
                link: 'https://github.com/ProjectClash/Clash'
              }
            ]
          }
        ],
        sidebar: {
          '/guide/': [
            {
              text: 'Guide',
              items: [
                { text: 'Getting started', link: '/guide/' },
                { text: 'Everyday use', link: '/guide/everyday-use' },
                {
                  text: 'Device guides',
                  collapsed: true,
                  items: [
                    { text: 'iPhone and iPad', link: '/guide/ios' },
                    { text: 'Mac', link: '/guide/macos' },
                    { text: 'Apple TV', link: '/guide/tvos' }
                  ]
                },
                { text: 'Modules and HTTPS decryption', link: '/guide/modules' },
                { text: 'Proxy chains', link: '/guide/proxy-chain' },
                { text: 'UDP Fallback', link: '/guide/udp-fallback' },
                { text: 'clash-cli (command line)', link: '/guide/clash-cli' },
                { text: 'One-tap import for providers', link: '/guide/install-links' },
                {
                  text: 'Configuration best practices',
                  link: '/guide/config/best-practice'
                },
                {
                  text: 'Configuration reference',
                  link: '/guide/config/',
                  collapsed: true,
                  items: [
                    { text: 'General configuration', link: '/guide/config/general' },
                    { text: 'DNS', link: '/guide/config/dns' },
                    { text: 'Domain sniffing', link: '/guide/config/sniffer' },
                    { text: 'Inbound', link: '/guide/config/inbounds', collapsed: true, items: [{ text: 'TUN', link: '/guide/config/inbound' }] },
                    { text: 'Outbound proxies', link: '/guide/config/proxies', collapsed: true, items: [
                      { text: 'TLS and certificates', link: '/guide/config/outbound/tls' },
                      { text: 'Transports', link: '/guide/config/outbound/transport' },
                      { text: 'dialer-proxy', link: '/guide/config/outbound/dialer-proxy' },
                      { text: 'Built-in outbounds', link: '/guide/config/outbound/built-in' },
                      { text: 'HTTP / HTTPS', link: '/guide/config/outbound/http' },
                      { text: 'SOCKS5', link: '/guide/config/outbound/socks5' },
                      { text: 'Shadowsocks', link: '/guide/config/outbound/ss' },
                      { text: 'ShadowsocksR', link: '/guide/config/outbound/ssr' },
                      { text: 'Snell', link: '/guide/config/outbound/snell' },
                      { text: 'VMess', link: '/guide/config/outbound/vmess' },
                      { text: 'VLESS', link: '/guide/config/outbound/vless' },
                      { text: 'Trojan', link: '/guide/config/outbound/trojan' },
                      { text: 'AnyTLS', link: '/guide/config/outbound/anytls' },
                      { text: 'Mieru', link: '/guide/config/outbound/mieru' },
                      { text: 'Sudoku', link: '/guide/config/outbound/sudoku' },
                      { text: 'Hysteria', link: '/guide/config/outbound/hysteria' },
                      { text: 'Hysteria2', link: '/guide/config/outbound/hysteria2' },
                      { text: 'TUIC', link: '/guide/config/outbound/tuic' },
                      { text: 'ShadowQUIC', link: '/guide/config/outbound/shadowquic' },
                      { text: 'GOST Relay', link: '/guide/config/outbound/gost-relay' },
                      { text: 'WireGuard', link: '/guide/config/outbound/wireguard' },
                      { text: 'Tailscale', link: '/guide/config/outbound/tailscale' },
                      { text: 'ZeroTier', link: '/guide/config/outbound/zerotier' },
                      { text: 'EasyTier (macOS)', link: '/guide/config/outbound/easytier' },
                      { text: 'SSH', link: '/guide/config/outbound/ssh' },
                      { text: 'MASQUE', link: '/guide/config/outbound/masque' },
                      { text: 'TrustTunnel', link: '/guide/config/outbound/trusttunnel' },
                      { text: 'OpenVPN', link: '/guide/config/outbound/openvpn' }
                    ] },
                    { text: 'Proxy providers', link: '/guide/config/proxy-providers' },
                    { text: 'Proxy groups', link: '/guide/config/proxy-groups' },
                    { text: 'Routing rules', link: '/guide/config/rules' },
                    { text: 'Rule providers', link: '/guide/config/rule-providers' },
                    { text: 'Sub-rules', link: '/guide/config/sub-rules' },
                    { text: 'Tunnels', link: '/guide/config/tunnels' },
                    { text: 'NTP', link: '/guide/config/ntp' },
                    { text: 'Experimental configuration', link: '/guide/config/experimental' }
                  ]
                },
                {
                  text: 'Configuration notes',
                  collapsed: true,
                  items: [
                    { text: 'Differences by device', link: '/guide/config/apple-platforms' },
                    { text: 'Security', link: '/guide/config/security' }
                  ]
                },
                {
                  text: 'Compatibility',
                  link: '/guide/compatibility',
                  collapsed: true,
                  items: [
                    { text: 'mihomo', link: '/guide/compatibility/mihomo' },
                    { text: 'sing-box', link: '/guide/compatibility/sing-box' },
                    { text: 'Surge', link: '/guide/compatibility/surge' },
                    {
                      text: 'Quantumult X',
                      link: '/guide/compatibility/quantumult-x'
                    },
                    {
                      text: 'Shadowrocket',
                      link: '/guide/compatibility/shadowrocket'
                    },
                    { text: 'Stash', link: '/guide/compatibility/stash' },
                    { text: 'Loon', link: '/guide/compatibility/loon' }
                  ]
                },
                {
                  text: 'Supported protocols',
                  link: '/guide/protocols'
                },
                { text: 'Privacy model', link: '/guide/privacy-model' }
              ]
            }
          ]
        },
        outline: {
          level: [2, 3],
          label: 'On this page'
        },
        lastUpdated: {
          text: 'Last updated',
          formatOptions: {
            dateStyle: 'long'
          }
        },
        editLink: {
          pattern: 'https://github.com/ProjectClash/clash.md/edit/main/docs/:path',
          text: 'Edit this page on GitHub'
        },
        footer: {
          copyright: 'Copyright © 2026 The Clash Team'
        }
      }
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      description: 'App Store 上的 Clash 官方正版：用 Apple 原生打造的规则分流工具，全开源、全免费。',
      themeConfig: {
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        nav: [
          { text: 'iOS', link: '/zh/platforms/ios' },
          { text: 'macOS', link: '/zh/platforms/macos' },
          { text: 'tvOS', link: '/zh/platforms/tvos' },
          {
            text: '使用指南',
            link: '/zh/guide/',
            activeMatch: '^/zh/guide/'
          },
          { text: '隐私政策', link: '/zh/privacy' },
          { text: '使用条款', link: '/zh/terms' },
          {
            text: '社区',
            items: [
              {
                text: '官方频道',
                link: 'https://t.me/clashbyclash'
              },
              {
                text: '官方交流群',
                link: 'https://t.me/+t__WNRvjUbk3M2Nl'
              },
              {
                text: 'X · Clash',
                link: 'https://x.com/ClashbyClash'
              },
              {
                text: 'Clash 客户端',
                link: 'https://github.com/ProjectClash/Clash-Client'
              },
              {
                text: 'Clash Core',
                link: 'https://github.com/ProjectClash/Clash'
              }
            ]
          }
        ],
        sidebar: {
          '/zh/guide/': [
            {
              text: '使用指南',
              items: [
                { text: '开始使用', link: '/zh/guide/' },
                { text: '日常使用', link: '/zh/guide/everyday-use' },
                {
                  text: '按设备查看',
                  collapsed: true,
                  items: [
                    { text: 'iPhone 与 iPad', link: '/zh/guide/ios' },
                    { text: 'Mac', link: '/zh/guide/macos' },
                    { text: 'Apple TV', link: '/zh/guide/tvos' }
                  ]
                },
                { text: '模块与 HTTPS 解密', link: '/zh/guide/modules' },
                { text: '链式代理', link: '/zh/guide/proxy-chain' },
                { text: 'UDP 兜底', link: '/zh/guide/udp-fallback' },
                { text: 'clash-cli 命令行', link: '/zh/guide/clash-cli' },
                { text: '机场面板一键导入', link: '/zh/guide/install-links' },
                {
                  text: '配置最佳实践',
                  link: '/zh/guide/config/best-practice'
                },
                {
                  text: '配置参考',
                  link: '/zh/guide/config/',
                  collapsed: true,
                  items: [
                    { text: '全局配置', link: '/zh/guide/config/general' },
                    { text: 'DNS', link: '/zh/guide/config/dns' },
                    { text: '域名嗅探', link: '/zh/guide/config/sniffer' },
                    { text: '入站', link: '/zh/guide/config/inbounds', collapsed: true, items: [{ text: 'TUN', link: '/zh/guide/config/inbound' }] },
                    { text: '出站代理', link: '/zh/guide/config/proxies', collapsed: true, items: [
                      { text: 'TLS 与证书', link: '/zh/guide/config/outbound/tls' },
                      { text: '传输层配置', link: '/zh/guide/config/outbound/transport' },
                      { text: 'dialer-proxy', link: '/zh/guide/config/outbound/dialer-proxy' },
                      { text: '内置出站', link: '/zh/guide/config/outbound/built-in' },
                      { text: 'HTTP / HTTPS', link: '/zh/guide/config/outbound/http' },
                      { text: 'SOCKS5', link: '/zh/guide/config/outbound/socks5' },
                      { text: 'Shadowsocks', link: '/zh/guide/config/outbound/ss' },
                      { text: 'ShadowsocksR', link: '/zh/guide/config/outbound/ssr' },
                      { text: 'Snell', link: '/zh/guide/config/outbound/snell' },
                      { text: 'VMess', link: '/zh/guide/config/outbound/vmess' },
                      { text: 'VLESS', link: '/zh/guide/config/outbound/vless' },
                      { text: 'Trojan', link: '/zh/guide/config/outbound/trojan' },
                      { text: 'AnyTLS', link: '/zh/guide/config/outbound/anytls' },
                      { text: 'Mieru', link: '/zh/guide/config/outbound/mieru' },
                      { text: 'Sudoku', link: '/zh/guide/config/outbound/sudoku' },
                      { text: 'Hysteria', link: '/zh/guide/config/outbound/hysteria' },
                      { text: 'Hysteria2', link: '/zh/guide/config/outbound/hysteria2' },
                      { text: 'TUIC', link: '/zh/guide/config/outbound/tuic' },
                      { text: 'ShadowQUIC', link: '/zh/guide/config/outbound/shadowquic' },
                      { text: 'GOST Relay', link: '/zh/guide/config/outbound/gost-relay' },
                      { text: 'WireGuard', link: '/zh/guide/config/outbound/wireguard' },
                      { text: 'Tailscale', link: '/zh/guide/config/outbound/tailscale' },
                      { text: 'ZeroTier', link: '/zh/guide/config/outbound/zerotier' },
                      { text: 'EasyTier（macOS）', link: '/zh/guide/config/outbound/easytier' },
                      { text: 'SSH', link: '/zh/guide/config/outbound/ssh' },
                      { text: 'MASQUE', link: '/zh/guide/config/outbound/masque' },
                      { text: 'TrustTunnel', link: '/zh/guide/config/outbound/trusttunnel' },
                      { text: 'OpenVPN', link: '/zh/guide/config/outbound/openvpn' }
                    ] },
                    { text: '代理集合', link: '/zh/guide/config/proxy-providers' },
                    { text: '策略组', link: '/zh/guide/config/proxy-groups' },
                    { text: '路由规则', link: '/zh/guide/config/rules' },
                    { text: '规则集', link: '/zh/guide/config/rule-providers' },
                    { text: '子规则', link: '/zh/guide/config/sub-rules' },
                    { text: '流量隧道', link: '/zh/guide/config/tunnels' },
                    { text: 'NTP', link: '/zh/guide/config/ntp' },
                    { text: '实验性配置', link: '/zh/guide/config/experimental' }
                  ]
                },
                {
                  text: '配置补充说明',
                  collapsed: true,
                  items: [
                    { text: '三平台差异', link: '/zh/guide/config/apple-platforms' },
                    { text: '安全说明', link: '/zh/guide/config/security' }
                  ]
                },
                {
                  text: '兼容性说明',
                  link: '/zh/guide/compatibility',
                  collapsed: true,
                  items: [
                    { text: 'mihomo', link: '/zh/guide/compatibility/mihomo' },
                    {
                      text: 'sing-box',
                      link: '/zh/guide/compatibility/sing-box'
                    },
                    { text: 'Surge', link: '/zh/guide/compatibility/surge' },
                    {
                      text: 'Quantumult X',
                      link: '/zh/guide/compatibility/quantumult-x'
                    },
                    {
                      text: 'Shadowrocket（小火箭）',
                      link: '/zh/guide/compatibility/shadowrocket'
                    },
                    { text: 'Stash', link: '/zh/guide/compatibility/stash' },
                    { text: 'Loon', link: '/zh/guide/compatibility/loon' }
                  ]
                },
                {
                  text: '支持的协议',
                  link: '/zh/guide/protocols'
                },
                { text: '隐私模型', link: '/zh/guide/privacy-model' }
              ]
            }
          ]
        },
        outline: {
          level: [2, 3],
          label: '本页内容'
        },
        lastUpdated: {
          text: '最后更新',
          formatOptions: {
            dateStyle: 'long'
          }
        },
        editLink: {
          pattern: 'https://github.com/ProjectClash/clash.md/edit/main/docs/:path',
          text: '在 GitHub 编辑此页'
        },
        docFooter: {
          prev: '上一页',
          next: '下一页'
        },
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '返回顶部',
        langMenuLabel: '切换语言',
        footer: {
          copyright: 'Copyright © 2026 The Clash Team'
        }
      }
    },
    ja: {
      label: '日本語',
      lang: 'ja-JP',
      link: '/ja/',
      description:
        'App Store の Clash 公式版。Apple ネイティブのルールベースプロキシで、全機能オープンソース、完全無料。',
      themeConfig: {
        darkModeSwitchLabel: '外観',
        lightModeSwitchTitle: 'ライトモードに切り替え',
        darkModeSwitchTitle: 'ダークモードに切り替え',
        skipToContentLabel: '本文へ移動',
        navMenuLabel: 'メインナビゲーション',
        mobileMenuLabel: 'メニュー',
        nav: [
          { text: 'iOS', link: '/ja/platforms/ios' },
          { text: 'macOS', link: '/ja/platforms/macos' },
          { text: 'tvOS', link: '/ja/platforms/tvos' },
          {
            text: 'ガイド',
            link: '/ja/guide/',
            activeMatch: '^/ja/guide/'
          },
          { text: 'プライバシー', link: '/ja/privacy' },
          { text: '利用規約', link: '/ja/terms' },
          {
            text: 'コミュニティ',
            items: [
              {
                text: 'Telegram・公式チャンネル',
                link: 'https://t.me/clashbyclash'
              },
              {
                text: 'Telegram・公式グループ',
                link: 'https://t.me/+t__WNRvjUbk3M2Nl'
              },
              {
                text: 'X・Clash',
                link: 'https://x.com/ClashbyClash'
              },
              {
                text: 'GitHub・Clash アプリ',
                link: 'https://github.com/ProjectClash/Clash-Client'
              },
              {
                text: 'GitHub・Clash Core',
                link: 'https://github.com/ProjectClash/Clash'
              }
            ]
          }
        ],
        sidebar: {
          '/ja/guide/': [
            {
              text: 'ガイド',
              items: [
                { text: 'はじめに', link: '/ja/guide/' },
                { text: '日常の使い方', link: '/ja/guide/everyday-use' },
                {
                  text: 'デバイス別ガイド',
                  collapsed: true,
                  items: [
                    { text: 'iPhone・iPad', link: '/ja/guide/ios' },
                    { text: 'Mac', link: '/ja/guide/macos' },
                    { text: 'Apple TV', link: '/ja/guide/tvos' }
                  ]
                },
                { text: 'モジュールとHTTPS復号', link: '/ja/guide/modules' },
                { text: 'プロキシチェーン', link: '/ja/guide/proxy-chain' },
                { text: 'UDPフォールバック', link: '/ja/guide/udp-fallback' },
                { text: 'clash-cli（コマンドライン）', link: '/ja/guide/clash-cli' },
                { text: 'プロバイダのワンタップ取り込み', link: '/ja/guide/install-links' },
                {
                  text: '構成のベストプラクティス',
                  link: '/ja/guide/config/best-practice'
                },
                {
                  text: '構成リファレンス',
                  link: '/ja/guide/config/',
                  collapsed: true,
                  items: [
                    { text: '一般構成', link: '/ja/guide/config/general' },
                    { text: 'DNS', link: '/ja/guide/config/dns' },
                    { text: 'ドメインスニッフィング', link: '/ja/guide/config/sniffer' },
                    { text: 'インバウンド', link: '/ja/guide/config/inbounds', collapsed: true, items: [{ text: 'TUN', link: '/ja/guide/config/inbound' }] },
                    { text: 'アウトバウンドプロキシ', link: '/ja/guide/config/proxies', collapsed: true, items: [
                      { text: 'TLSと証明書', link: '/ja/guide/config/outbound/tls' },
                      { text: 'トランスポート', link: '/ja/guide/config/outbound/transport' },
                      { text: 'dialer-proxy', link: '/ja/guide/config/outbound/dialer-proxy' },
                      { text: '組み込みアウトバウンド', link: '/ja/guide/config/outbound/built-in' },
                      { text: 'HTTP / HTTPS', link: '/ja/guide/config/outbound/http' },
                      { text: 'SOCKS5', link: '/ja/guide/config/outbound/socks5' },
                      { text: 'Shadowsocks', link: '/ja/guide/config/outbound/ss' },
                      { text: 'ShadowsocksR', link: '/ja/guide/config/outbound/ssr' },
                      { text: 'Snell', link: '/ja/guide/config/outbound/snell' },
                      { text: 'VMess', link: '/ja/guide/config/outbound/vmess' },
                      { text: 'VLESS', link: '/ja/guide/config/outbound/vless' },
                      { text: 'Trojan', link: '/ja/guide/config/outbound/trojan' },
                      { text: 'AnyTLS', link: '/ja/guide/config/outbound/anytls' },
                      { text: 'Mieru', link: '/ja/guide/config/outbound/mieru' },
                      { text: 'Sudoku', link: '/ja/guide/config/outbound/sudoku' },
                      { text: 'Hysteria', link: '/ja/guide/config/outbound/hysteria' },
                      { text: 'Hysteria2', link: '/ja/guide/config/outbound/hysteria2' },
                      { text: 'TUIC', link: '/ja/guide/config/outbound/tuic' },
                      { text: 'ShadowQUIC', link: '/ja/guide/config/outbound/shadowquic' },
                      { text: 'GOST Relay', link: '/ja/guide/config/outbound/gost-relay' },
                      { text: 'WireGuard', link: '/ja/guide/config/outbound/wireguard' },
                      { text: 'Tailscale', link: '/ja/guide/config/outbound/tailscale' },
                      { text: 'ZeroTier', link: '/ja/guide/config/outbound/zerotier' },
                      { text: 'EasyTier（macOS）', link: '/ja/guide/config/outbound/easytier' },
                      { text: 'SSH', link: '/ja/guide/config/outbound/ssh' },
                      { text: 'MASQUE', link: '/ja/guide/config/outbound/masque' },
                      { text: 'TrustTunnel', link: '/ja/guide/config/outbound/trusttunnel' },
                      { text: 'OpenVPN', link: '/ja/guide/config/outbound/openvpn' }
                    ] },
                    { text: 'プロキシプロバイダ', link: '/ja/guide/config/proxy-providers' },
                    { text: 'プロキシグループ', link: '/ja/guide/config/proxy-groups' },
                    { text: 'ルーティングルール', link: '/ja/guide/config/rules' },
                    { text: 'ルールプロバイダ', link: '/ja/guide/config/rule-providers' },
                    { text: 'サブルール', link: '/ja/guide/config/sub-rules' },
                    { text: 'トンネル', link: '/ja/guide/config/tunnels' },
                    { text: 'NTP', link: '/ja/guide/config/ntp' },
                    { text: '実験的な構成', link: '/ja/guide/config/experimental' }
                  ]
                },
                {
                  text: '構成の補足',
                  collapsed: true,
                  items: [
                    { text: 'デバイスによる違い', link: '/ja/guide/config/apple-platforms' },
                    { text: 'セキュリティ', link: '/ja/guide/config/security' }
                  ]
                },
                {
                  text: '互換性',
                  link: '/ja/guide/compatibility',
                  collapsed: true,
                  items: [
                    { text: 'mihomo', link: '/ja/guide/compatibility/mihomo' },
                    { text: 'sing-box', link: '/ja/guide/compatibility/sing-box' },
                    { text: 'Surge', link: '/ja/guide/compatibility/surge' },
                    { text: 'Quantumult X', link: '/ja/guide/compatibility/quantumult-x' },
                    { text: 'Shadowrocket', link: '/ja/guide/compatibility/shadowrocket' },
                    { text: 'Stash', link: '/ja/guide/compatibility/stash' },
                    { text: 'Loon', link: '/ja/guide/compatibility/loon' }
                  ]
                },
                { text: '対応プロトコル', link: '/ja/guide/protocols' },
                { text: 'プライバシーモデル', link: '/ja/guide/privacy-model' }
              ]
            }
          ]
        },
        outline: {
          level: [2, 3],
          label: 'このページの内容'
        },
        lastUpdated: {
          text: '最終更新',
          formatOptions: {
            dateStyle: 'long'
          }
        },
        editLink: {
          pattern: 'https://github.com/ProjectClash/clash.md/edit/main/docs/:path',
          text: 'GitHubでこのページを編集'
        },
        docFooter: {
          prev: '前へ',
          next: '次へ'
        },
        sidebarMenuLabel: 'メニュー',
        returnToTopLabel: 'トップへ戻る',
        langMenuLabel: '言語を切り替え',
        footer: {
          copyright: 'Copyright © 2026 The Clash Team'
        }
      }
    }
  },
  themeConfig: {
    logo: '/brand/clash-app-icon.svg',
    siteTitle: 'Clash',
    search: {
      provider: 'local',
      options: {
        // The home, Core, and product pages write their headings as HTML
        // without anchors, and VitePress only indexes sections that start at
        // an anchored heading. Index each of those pages as one section under
        // its title, linking to the top of the page.
        async _render(src, env, md) {
          const html = await md.renderAsync(src, env)
          if (env.frontmatter?.search === false) return ''
          if (html.includes('class="header-anchor"')) return html

          const title = md.utils.escapeHtml(env.frontmatter?.title ?? '')
          return `<h1>${title}<a class="header-anchor" href="#"></a></h1>${html}`
        },
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: '搜索',
                buttonAriaLabel: '搜索'
              },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '清除搜索',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有找到相关结果',
                footer: {
                  selectText: '打开',
                  selectKeyAriaLabel: '回车键',
                  navigateText: '切换',
                  navigateUpKeyAriaLabel: '上箭头',
                  navigateDownKeyAriaLabel: '下箭头',
                  closeText: '关闭',
                  closeKeyAriaLabel: 'Esc 键'
                }
              }
            }
          },
          ja: {
            translations: {
              button: {
                buttonText: '検索',
                buttonAriaLabel: '検索'
              },
              modal: {
                displayDetails: '詳細リストを表示',
                resetButtonTitle: '検索をクリア',
                backButtonTitle: '検索を閉じる',
                noResultsText: '該当する結果が見つかりません',
                footer: {
                  selectText: '開く',
                  selectKeyAriaLabel: 'Enterキー',
                  navigateText: '移動',
                  navigateUpKeyAriaLabel: '上矢印キー',
                  navigateDownKeyAriaLabel: '下矢印キー',
                  closeText: '閉じる',
                  closeKeyAriaLabel: 'Escキー'
                }
              }
            }
          }
        }
      }
    }
  }
})
