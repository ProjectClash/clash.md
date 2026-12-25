<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import ClashMascot from './ClashMascot.vue'
import { localeOf, localePath } from '../locale'

const { lang } = useData()
const copy = {
  en: {
    title: 'A little guidance goes a long way.',
    text: 'From your first connection to making Clash your own.',
    open: 'Open the guide'
  },
  zh: { title: '先看文档，少走弯路。', text: '从第一次连接，到把 Clash 用顺手。', open: '打开使用指南' },
  ja: { title: '先に読めば、近道になる。', text: 'はじめての接続から、自分好みに使いこなすまで。', open: 'ガイドを開く' },
  ru: {
    title: 'С руководством — быстрее.',
    text: 'От первого подключения до настройки Clash под себя.',
    open: 'Открыть руководство'
  }
} as const
const locale = computed(() => localeOf(lang.value))
const t = computed(() => copy[locale.value])
const guideLink = computed(() => withBase(localePath(locale.value, '/guide/')))
</script>

<template>
  <section class="clash-guide-invite" aria-labelledby="clash-guide-invite-title">
    <div class="clash-guide-invite__copy">
      <h2 id="clash-guide-invite-title">
        {{ t.title }}
      </h2>
      <p>{{ t.text }}</p>
      <a :href="guideLink">{{ t.open }} <span aria-hidden="true">→</span></a>
    </div>
    <ClashMascot pose="welcome" />
  </section>
</template>

<style scoped>
.clash-guide-invite {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  width: calc(100% - 48px);
  max-width: 896px;
  margin: 0 auto 16px;
  padding: 24px 12px 0;
  border-top: 1px solid var(--vp-c-divider);
}

.clash-guide-invite__copy {
  min-width: 0;
}

.clash-guide-invite h2 {
  margin: 0 !important;
  padding: 0;
  border: 0;
  font-size: clamp(20px, 2.4vw, 26px);
  line-height: 1.4;
}

.clash-guide-invite p {
  margin: 8px 0 14px;
  color: var(--vp-c-text-2);
  font-size: 15px;
}

.clash-guide-invite a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  color: var(--vp-c-brand-1);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

.clash-guide-invite a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (max-width: 640px) {
  .clash-guide-invite {
    gap: 8px;
    margin-top: 0;
    padding: 20px 0 0;
  }

  .clash-guide-invite .clash-mascot {
    width: 88px;
    height: 132px;
  }
}
</style>
