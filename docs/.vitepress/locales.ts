// Japanese and Russian share the English navigation: the same pages in the same
// order, with these labels. A label that is not listed keeps its English text,
// which is right for protocol and product names.
import type { DefaultTheme } from 'vitepress'

type Translated = 'ja' | 'ru'

export const labels: Record<Translated, Record<string, string>> = {
  ja: {
    Guide: 'ガイド',
    Privacy: 'プライバシー',
    Terms: '利用規約',
    Community: 'コミュニティ',
    'Telegram · Official channel': 'Telegram · 公式チャンネル（中国語）',
    'Telegram · Official group': 'Telegram · 公式グループ（中国語）',
    'GitHub · Clash app': 'GitHub · Clashアプリ',
    'Getting started': 'はじめに',
    'Everyday use': '日常の使い方',
    'Device guides': 'デバイス別ガイド',
    'iPhone and iPad': 'iPhoneとiPad',
    'Modules and HTTPS decryption': 'モジュールとHTTPS復号',
    'Proxy chains': 'プロキシチェーン',
    'UDP Fallback': 'UDPフォールバック',
    'Agent': 'エージェント',
    'clash-cli (command line)': 'clash-cli（コマンドライン）',
    'One-tap import for providers': 'プロバイダ向けワンタップ読み込み',
    'Configuration best practices': '構成のベストプラクティス',
    'Configuration reference': '構成リファレンス',
    'General configuration': '全般の設定',
    'Domain sniffing': 'ドメインスニッフィング',
    Inbound: 'インバウンド',
    'Outbound proxies': 'アウトバウンドプロキシ',
    'TLS and certificates': 'TLSと証明書',
    Transports: 'トランスポート',
    'Built-in outbounds': '組み込みのアウトバウンド',
    'EasyTier (macOS)': 'EasyTier（macOS）',
    'Proxy providers': 'プロキシプロバイダ',
    'Proxy groups': 'プロキシグループ',
    'Routing rules': 'ルーティングルール',
    'Rule providers': 'ルールプロバイダ',
    'Sub-rules': 'サブルール',
    Tunnels: '通信トンネル',
    'Experimental configuration': '実験的機能',
    'Configuration notes': '構成の補足',
    'Differences by device': 'デバイスごとの違い',
    Security: 'セキュリティ',
    Compatibility: '互換性',
    'Supported protocols': '対応プロトコル',
    'Privacy model': 'プライバシーモデル'
  },
  ru: {
    Guide: 'Руководство',
    Privacy: 'Конфиденциальность',
    Terms: 'Условия',
    Community: 'Сообщество',
    'Telegram · Official channel': 'Telegram · официальный канал (на китайском)',
    'Telegram · Official group': 'Telegram · официальная группа (на китайском)',
    'GitHub · Clash app': 'GitHub · приложение Clash',
    'Getting started': 'Начало работы',
    'Everyday use': 'Повседневное использование',
    'Device guides': 'Руководства по устройствам',
    'iPhone and iPad': 'iPhone и iPad',
    'Modules and HTTPS decryption': 'Модули и расшифровка HTTPS',
    'Proxy chains': 'Цепочки прокси',
    'UDP Fallback': 'Защита от утечки UDP',
    'Agent': 'Агент',
    'clash-cli (command line)': 'clash-cli (командная строка)',
    'One-tap import for providers': 'Импорт в одно касание для провайдеров',
    'Configuration best practices': 'Рекомендации по конфигурации',
    'Configuration reference': 'Справочник по конфигурации',
    'General configuration': 'Основные настройки',
    'Domain sniffing': 'Сниффер доменов',
    Inbound: 'Входящие подключения',
    'Outbound proxies': 'Исходящие прокси',
    'TLS and certificates': 'TLS и сертификаты',
    Transports: 'Транспорты',
    'Built-in outbounds': 'Встроенные исходящие подключения',
    'Proxy providers': 'Списки узлов',
    'Proxy groups': 'Группы прокси',
    'Routing rules': 'Правила маршрутизации',
    'Rule providers': 'Наборы правил',
    'Sub-rules': 'Подправила',
    Tunnels: 'Туннели',
    'Experimental configuration': 'Экспериментальные настройки',
    'Configuration notes': 'Дополнительно о конфигурации',
    'Differences by device': 'Различия между устройствами',
    Security: 'Безопасность',
    Compatibility: 'Совместимость',
    'Supported protocols': 'Поддерживаемые протоколы',
    'Privacy model': 'Модель конфиденциальности'
  }
}

export function translateNavigation<T>(value: T, locale: Translated): T {
  if (Array.isArray(value)) return value.map((item) => translateNavigation(item, locale)) as T
  if (!value || typeof value !== 'object') return value
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => {
      if (key === 'text') return [key, labels[locale][item as string] ?? item]
      if (key === 'link' && (item as string).startsWith('/')) return [key, `/${locale}${item}`]
      if (key === 'activeMatch') return [key, (item as string).replace(/^\^/, `^/${locale}`)]
      return [key.startsWith('/') ? `/${locale}${key}` : key, translateNavigation(item, locale)]
    })
  ) as T
}

export const interfaceText: Record<Translated, DefaultTheme.Config> = {
  ja: {
    darkModeSwitchLabel: '外観',
    lightModeSwitchTitle: 'ライトモードに切り替え',
    darkModeSwitchTitle: 'ダークモードに切り替え',
    outline: { level: [2, 3], label: 'このページの内容' },
    lastUpdated: { text: '最終更新', formatOptions: { dateStyle: 'long' } },
    docFooter: { prev: '前のページ', next: '次のページ' },
    sidebarMenuLabel: 'メニュー',
    returnToTopLabel: 'トップに戻る',
    langMenuLabel: '言語を切り替え',
    skipToContentLabel: '本文へスキップ'
  },
  ru: {
    darkModeSwitchLabel: 'Оформление',
    lightModeSwitchTitle: 'Включить светлое оформление',
    darkModeSwitchTitle: 'Включить темное оформление',
    outline: { level: [2, 3], label: 'На этой странице' },
    lastUpdated: { text: 'Обновлено', formatOptions: { dateStyle: 'long' } },
    docFooter: { prev: 'Назад', next: 'Далее' },
    sidebarMenuLabel: 'Меню',
    returnToTopLabel: 'Наверх',
    langMenuLabel: 'Сменить язык',
    skipToContentLabel: 'Перейти к содержанию'
  }
}

export const editLinkText: Record<Translated, string> = {
  ja: 'GitHubでこのページを編集',
  ru: 'Изменить эту страницу на GitHub'
}

const searchText = (
  button: string, details: string, clear: string, back: string, empty: string,
  open: string, move: string, close: string, enter: string, up: string, down: string, escape: string
) => ({
  translations: {
    button: { buttonText: button, buttonAriaLabel: button },
    modal: {
      displayDetails: details,
      resetButtonTitle: clear,
      backButtonTitle: back,
      noResultsText: empty,
      footer: {
        selectText: open, selectKeyAriaLabel: enter,
        navigateText: move, navigateUpKeyAriaLabel: up, navigateDownKeyAriaLabel: down,
        closeText: close, closeKeyAriaLabel: escape
      }
    }
  }
})

export const searchLocales = {
  ja: searchText('検索', '詳細を表示', '検索をクリア', '検索を閉じる', '見つかりませんでした：',
    '開く', '移動', '閉じる', 'Returnキー', '上矢印キー', '下矢印キー', 'Escキー'),
  ru: searchText('Поиск', 'Показать подробности', 'Очистить поиск', 'Закрыть поиск', 'Ничего не найдено:',
    'открыть', 'перейти', 'закрыть', 'клавиша Return', 'стрелка вверх', 'стрелка вниз', 'клавиша Esc')
}

// Page metadata for every language, English included.
export const SITE_LOCALES = {
  en: {
    lang: 'en-US', prefix: '', openGraph: 'en_US',
    home: 'Home', guide: 'Guide', compatibility: 'Compatibility',
    filmAlt: 'Clash · Your rules. Your way.',
    imageAlt: 'Clash Official Site: Same profiles. Same rules. Clash running natively on Apple TV, Mac, iPad, and iPhone'
  },
  zh: {
    lang: 'zh-CN', prefix: '/zh', openGraph: 'zh_CN',
    home: '首页', guide: '使用指南', compatibility: '兼容性说明',
    filmAlt: 'Clash · 规则，你定。',
    imageAlt: 'Clash 官方网站：还是原来的配置，还是熟悉的规则。Clash 原生运行在 Apple TV、Mac、iPad 与 iPhone 上'
  },
  ja: {
    lang: 'ja-JP', prefix: '/ja', openGraph: 'ja_JP',
    home: 'ホーム', guide: 'ガイド', compatibility: '互換性',
    filmAlt: 'Clash · ルールは、自分で決める。',
    imageAlt: 'Clash公式サイト：プロファイルも、ルールも、そのまま。Apple TV、Mac、iPad、iPhoneでネイティブに動作するClash'
  },
  ru: {
    lang: 'ru-RU', prefix: '/ru', openGraph: 'ru_RU',
    home: 'Главная', guide: 'Руководство', compatibility: 'Совместимость',
    filmAlt: 'Clash · Правила задаете вы.',
    imageAlt: 'Официальный сайт Clash: те же профили, те же правила. Clash работает нативно на Apple TV, Mac, iPad и iPhone'
  }
} as const
export type SiteLocale = keyof typeof SITE_LOCALES
