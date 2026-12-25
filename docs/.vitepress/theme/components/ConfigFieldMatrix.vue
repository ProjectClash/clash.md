<script setup lang="ts">
import { computed, ref } from 'vue'
import snapshot from '../../data/config-reference.json'
import tunAudit from '../../data/tun-reference.json'
import fieldAudit from '../../data/config-field-audit.json'
import notesJa from '../../data/config-field-notes.ja.json'
import notesRu from '../../data/config-field-notes.ru.json'
import { localePath, type SiteLocale } from '../locale'

const reviewedFields = new Map(fieldAudit.fields.map((field) => [field.path, field]))

const tunFields = new Map(tunAudit.fields.map((field) => [field.path, field]))

type Platform = 'all' | 'ios' | 'macos' | 'tvos'
type Status = 'supported' | 'limited' | 'advanced' | 'unsupported' | 'na'

const props = withDefaults(defineProps<{ lang?: SiteLocale; category?: string }>(), {
  lang: 'en',
  category: ''
})

const query = ref('')
const platform = ref<Platform>('all')
const status = ref<'all' | Status>('all')

const copy = {
  en: {
    search: 'Search configuration fields', platform: 'Platform', status: 'Status', all: 'All',
    field: 'Field', type: 'Type', notes: 'Platform notes', shown: (count: number) => `${count} fields shown`, empty: 'No matching fields.',
    supported: 'Supported', limited: 'Managed / limited', advanced: 'Advanced', unsupported: 'Unsupported', na: 'Not applicable',
    boolean: 'Boolean', integer: 'Integer', list: 'List', mapping: 'Mapping', string: 'String',
    tunNote: 'Some TUN settings vary by version. ', tunGuide: 'TUN guide and version notes', stop: '.', tunField: 'See TUN field guide'
  },
  zh: {
    search: '搜索配置字段', platform: '平台', status: '状态', all: '全部',
    field: '字段', type: '类型', notes: '平台说明', shown: (count: number) => `${count} 个字段`, empty: '没有匹配的字段。',
    supported: '支持', limited: '受管理 / 有限制', advanced: '高级功能', unsupported: '不支持', na: '不适用',
    boolean: '布尔值', integer: '整数', list: '列表', mapping: '映射', string: '字符串',
    tunNote: '部分 TUN 设置随版本变化。', tunGuide: '查看 TUN 使用说明', stop: '。', tunField: '查看 TUN 使用说明'
  },
  ja: {
    search: '構成フィールドを検索', platform: 'プラットフォーム', status: '状態', all: 'すべて',
    field: 'フィールド', type: '型', notes: 'プラットフォームごとの注意', shown: (count: number) => `${count}件のフィールド`, empty: '一致するフィールドはありません。',
    supported: '対応', limited: 'Clashが管理／制限あり', advanced: '上級者向け', unsupported: '非対応', na: '対象外',
    boolean: '真偽値', integer: '整数', list: 'リスト', mapping: 'マッピング', string: '文字列',
    tunNote: 'TUNの設定には、バージョンによって異なるものがあります。', tunGuide: 'TUNガイドとバージョンごとの注意', stop: '', tunField: 'TUNのフィールド説明を見る'
  },
  ru: {
    search: 'Поиск полей конфигурации', platform: 'Платформа', status: 'Статус', all: 'Все',
    field: 'Поле', type: 'Тип', notes: 'Особенности платформ', shown: (count: number) => `Полей: ${count}`, empty: 'Подходящих полей нет.',
    supported: 'Поддерживается', limited: 'Управляет Clash / с ограничениями', advanced: 'Для опытных', unsupported: 'Не поддерживается', na: 'Не применяется',
    boolean: 'Логический', integer: 'Целое число', list: 'Список', mapping: 'Словарь', string: 'Строка',
    tunNote: 'Некоторые параметры TUN зависят от версии. ', tunGuide: 'Руководство по TUN и особенности версий', stop: '.', tunField: 'См. описание полей TUN'
  }
} as const

const t = computed(() => copy[props.lang])
const fields = computed(() => snapshot.fields.filter((field) => !props.category || field.category === props.category))
const filtered = computed(() => {
  const needle = query.value.trim().toLowerCase()
  return fields.value.filter((field) => {
    if (needle && !field.path.toLowerCase().includes(needle) && !field.type.toLowerCase().includes(needle)) return false
    if (status.value !== 'all') {
      if (platform.value === 'all') {
        if (!(['ios', 'macos', 'tvos'] as const).some((key) => field[key].status === status.value)) return false
      } else if (field[platform.value].status !== status.value) return false
    }
    return true
  })
})

const statusText = (value: Status) => t.value[value]
const fieldTypeText = (value: string) => {
  if (value === 'bool') return t.value.boolean
  if (/^(u?int)(32|64)?$/.test(value)) return t.value.integer
  if (value.startsWith('[]')) return t.value.list
  if (value.includes('map') || value.includes('OrderedMap')) return t.value.mapping
  return t.value.string
}
const translatedNotes: Partial<Record<SiteLocale, Record<string, string>>> = { ja: notesJa, ru: notesRu }
const noteText = (field: typeof snapshot.fields[number]) => {
  const translated = translatedNotes[props.lang]
  if (translated) return translated[field.path] ?? ''
  const reviewed = reviewedFields.get(field.path)
  return reviewed ? reviewed[props.lang as 'en' | 'zh'] : ''
}

</script>

<template>
  <div class="config-matrix">
    <div v-if="fields.length > 6" class="config-matrix__controls">
      <label>
        <span>{{ t.search }}</span>
        <input v-model="query" type="search" :placeholder="t.search" autocomplete="off">
      </label>
      <label>
        <span>{{ t.platform }}</span>
        <select v-model="platform">
          <option value="all">{{ t.all }}</option>
          <option value="ios">iOS / iPadOS</option>
          <option value="macos">macOS</option>
          <option value="tvos">tvOS</option>
        </select>
      </label>
      <label>
        <span>{{ t.status }}</span>
        <select v-model="status">
          <option value="all">{{ t.all }}</option>
          <option value="supported">{{ t.supported }}</option>
          <option value="limited">{{ t.limited }}</option>
          <option value="advanced">{{ t.advanced }}</option>
          <option value="unsupported">{{ t.unsupported }}</option>
          <option value="na">{{ t.na }}</option>
        </select>
      </label>
    </div>
    <p v-if="!category || category === 'inbound'">
      {{ t.tunNote }}<a :href="localePath(lang, '/guide/config/inbound#scope')">{{ t.tunGuide }}</a>{{ t.stop }}
    </p>
    <p class="config-matrix__count" aria-live="polite">{{ t.shown(filtered.length) }}</p>
    <div class="config-matrix__table-wrap">
      <table v-if="filtered.length" class="config-matrix__table">
        <thead><tr><th>{{ t.field }}</th><th>{{ t.type }}</th><th>iOS</th><th>macOS</th><th>tvOS</th><th>{{ t.notes }}</th></tr></thead>
        <tbody>
          <tr v-for="field in filtered" :key="field.path">
            <td><code>{{ field.path }}</code></td>
            <td>{{ fieldTypeText(field.type) }}</td>
            <td v-for="key in (['ios', 'macos', 'tvos'] as const)" :key="key">
              <span class="config-status" :class="`config-status--${field[key].status}`">{{ statusText(field[key].status as Status) }}</span>
            </td>
            <td>
              <a v-if="tunFields.has(field.path)" :href="localePath(lang, '/guide/config/inbound#fields')">{{ t.tunField }}</a>
              <template v-else>{{ noteText(field) }}</template>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-else class="config-matrix__empty">{{ t.empty }}</p>
    </div>
  </div>
</template>
