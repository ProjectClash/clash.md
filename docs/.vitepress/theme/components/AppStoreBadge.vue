<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    destination?: 'default' | 'iphone' | 'mac' | 'tv'
    locale?: 'en' | 'zh' | 'ja' | 'ru'
    platform?: 'app-store' | 'mac-app-store' | 'apple-tv'
  }>(),
  {
    destination: 'default',
    locale: 'en',
    platform: 'app-store'
  }
)

const appStoreBaseUrl = 'https://apps.apple.com/app/id6794257189'
const appStoreUrl =
  props.destination === 'default'
    ? appStoreBaseUrl
    : `${appStoreBaseUrl}?platform=${props.destination}`
const accessibleLabels = {
  en: {
    'app-store': 'Download Clash on the App Store',
    'mac-app-store': 'Download Clash on the Mac App Store',
    'apple-tv': 'Download Clash on Apple TV'
  },
  zh: {
    'app-store': '在 App Store 下载 Clash',
    'mac-app-store': '在 Mac App Store 下载 Clash',
    'apple-tv': '在 Apple TV 下载 Clash'
  },
  ja: {
    'app-store': 'App StoreでClashをダウンロード',
    'mac-app-store': 'Mac App StoreでClashをダウンロード',
    'apple-tv': 'Apple TVでClashをダウンロード'
  },
  ru: {
    'app-store': 'Загрузить Clash в App Store',
    'mac-app-store': 'Загрузить Clash в Mac App Store',
    'apple-tv': 'Загрузить Clash на Apple TV'
  }
} as const
const badgeWidths = {
  en: { 'app-store': 120, 'mac-app-store': 156, 'apple-tv': 113 },
  zh: { 'app-store': 109, 'mac-app-store': 140, 'apple-tv': 103 },
  ja: { 'app-store': 109, 'mac-app-store': 140, 'apple-tv': 103 },
  ru: { 'app-store': 120, 'mac-app-store': 156, 'apple-tv': 113 }
} as const
const accessibleLabel = accessibleLabels[props.locale][props.platform]
const badgeWidth = badgeWidths[props.locale][props.platform]
const notices = {
  en: {
    beta: 'Request TestFlight access',
    betaLabel: 'Request TestFlight access via Telegram',
    availability: 'If your Apple ID region is mainland China or Russia, switch to another App Store region to install.'
  },
  zh: {
    beta: '申请 TestFlight 资格',
    betaLabel: '通过 Telegram 申请 TestFlight 资格',
    availability: '如 Apple ID 地区为中国大陆或俄罗斯，请切换至其他 App Store 地区后安装。'
  },
  ja: {
    beta: 'TestFlightへの参加を申請',
    betaLabel: 'TelegramでTestFlightへの参加を申請',
    availability: 'Apple IDの地域が中国本土またはロシアの場合は、App Storeの地域を切り替えてからインストールしてください。'
  },
  ru: {
    beta: 'Запросить доступ к TestFlight',
    betaLabel: 'Запросить доступ к TestFlight в Telegram',
    availability: 'Если регион вашего Apple ID — Россия или материковый Китай, для установки смените регион App Store.'
  }
} as const
const { beta: betaText, betaLabel, availability: availabilityNotice } = notices[props.locale]

const badgeUrl = (style: 'black' | 'white') =>
  `/brand/${props.platform}-badge-${style}-${props.locale}.svg`
</script>

<template>
  <div class="app-store-download">
    <div class="app-store-download-actions">
      <a
        class="app-store-badge"
        :href="appStoreUrl"
        :aria-label="accessibleLabel"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          class="app-store-badge__image app-store-badge__image--black"
          :src="badgeUrl('black')"
          alt=""
          :width="badgeWidth"
          height="40"
          decoding="async"
          aria-hidden="true"
        >
        <img
          class="app-store-badge__image app-store-badge__image--white"
          :src="badgeUrl('white')"
          alt=""
          :width="badgeWidth"
          height="40"
          decoding="async"
          aria-hidden="true"
        >
      </a>
      <a
        class="telegram-beta-link"
        href="https://t.me/+t__WNRvjUbk3M2Nl"
        :aria-label="betaLabel"
        :title="betaLabel"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="telegram-beta-link__icon" aria-hidden="true" />
        <span>{{ betaText }}</span>
      </a>
    </div>
    <div class="app-store-availability-row">
      <p class="app-store-availability" role="note">
        <span class="app-store-availability__icon" aria-hidden="true">i</span>
        <span>{{ availabilityNotice }}</span>
      </p>
    </div>
  </div>
</template>
