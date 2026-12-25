// Keeps the Japanese and Russian pages in step with the English ones.
//
//   node scripts/l10n.mjs check [ja|ru] [page ...]   compare structure with English
//   node scripts/l10n.mjs fix [ja|ru]                rewrite links, images, and heading ids
//
// Translators copy an English page to docs/<locale>/<same path> and translate the
// text only. `fix` then points internal links at the locale, switches screenshots
// that exist in that language, sets component locales, and pins every heading to
// the English anchor, so a link such as /ja/guide/ios#manage-profiles always works.

import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

// The same slugs VitePress gives headings (@mdit-vue/shared).
const slugify = (text) => text.normalize('NFKD').replace(/[\u0300-\u036F]/g, '').replace(/[\u0000-\u001f]/g, '')
  .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-').replace(/-{2,}/g, '-').replace(/^-+|-+$/g, '')
  .replace(/^(\d)/, '_$1').toLowerCase()

const DOCS = 'docs'
const LOCALES = { ja: 'ja-JP', ru: 'ru-RU' }
const [mode, ...rest] = process.argv.slice(2)
const only = rest[0] in LOCALES ? rest.shift() : null
const wanted = rest.map((page) => page.replace(/^docs\/(?:(?:ja|ru)\/)?/, ''))

function pages(dir = DOCS) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (/^\.|^public$/.test(entry.name) || (dir === DOCS && ['zh', ...Object.keys(LOCALES)].includes(entry.name))) return []
      return pages(path)
    }
    return entry.name.endsWith('.md') && path !== join(DOCS, '404.md') ? [relative(DOCS, path)] : []
  })
}

// Splits a page into front matter, prose lines, and fenced code blocks.
function parse(text) {
  const front = text.match(/^---\n[\s\S]*?\n---\n/)?.[0] ?? ''
  const prose = []
  const code = []
  let fence = null
  for (const line of text.slice(front.length).split('\n')) {
    const mark = line.match(/^\s*(`{3,}|~{3,})(.*)$/)
    if (fence) {
      if (mark && mark[1].startsWith(fence.mark) && !mark[2].trim()) fence = null
      else fence.lines.push(line)
    } else if (mark) {
      fence = { mark: mark[1], lines: [mark[2].trim()] }
      code.push(fence.lines)
    } else prose.push(line)
  }
  return { front, prose, code }
}

const HEADING = /^(#{1,6})\s+(.*?)(?:\s*\{#([\w-]+)\})?\s*$/
const headings = (prose) => prose.map((line) => line.match(HEADING)).filter(Boolean)
const plain = (text) => text.replace(/<[^>]+>/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[`*]/g, '')
const count = (items) => items.reduce((map, item) => map.set(item, (map.get(item) ?? 0) + 1), new Map())
function difference(a, b) {
  const left = count(a)
  const right = count(b)
  return [...new Set([...a, ...b])].filter((key) => (left.get(key) ?? 0) !== (right.get(key) ?? 0))
    .map((key) => `${key} (en ${left.get(key) ?? 0}, here ${right.get(key) ?? 0})`)
}
const withoutComment = (line) => line.replace(/(^|\s)(#|\/\/)\s.*$/, '').trimEnd()

function check(page, locale) {
  const problems = []
  const path = join(DOCS, locale, page)
  if (!existsSync(path)) return ['missing']
  const source = parse(readFileSync(join(DOCS, page), 'utf8'))
  const target = parse(readFileSync(path, 'utf8'))
  const compare = (what, a, b) => { for (const d of difference(a, b)) problems.push(`${what}: ${d}`) }

  const levels = (parsed) => headings(parsed.prose).map((match) => match[1].length).join('')
  if (levels(source) !== levels(target)) problems.push(`headings: en ${levels(source)}, here ${levels(target)}`)
  if (source.code.length !== target.code.length) problems.push(`code blocks: en ${source.code.length}, here ${target.code.length}`)
  else source.code.forEach((lines, index) => {
    const a = lines.map(withoutComment)
    const b = target.code[index].map(withoutComment)
    const at = a.findIndex((line, i) => line !== b[i])
    if (at >= 0 || a.length !== b.length) problems.push(`code block ${index + 1} differs: ${JSON.stringify(a[at] ?? a.length)} / ${JSON.stringify(b[at] ?? b.length)}`)
  })

  const neutral = (link) => link.startsWith('/screenshots/')
    ? link.replace(/-(?:en|ja|ru)(?=\.webp$)|-(?:ja|ru)(?=-\d\d\.webp$)/, '').replace(/\/(?:en|ja|ru)-(?=\d\d\.webp$)/, '/')
    : link.replace(new RegExp(`^/${locale}(?=/|$)`), '').replace(/-(?:en|ja|ru)(?=\.(?:txt|js)$)/, '')
  const links = (parsed) => [...parsed.prose.join('\n').matchAll(/\]\(([^)\s]+)[^)]*\)|(?:href|src)="([^"]+)"/g)].map((m) => neutral(m[1] ?? m[2]))
  compare('link', links(source), links(target))
  const inline = (parsed) => [...parsed.prose.join('\n').matchAll(/(`+)([^`]+?)\1/g)].map((m) => m[2].replace(/\s+/g, ' ').replace(/-(?:en|ja|ru)(?=\.(?:txt|js)$)/, ''))
  compare('inline code', inline(source), inline(target))
  const tags = (parsed) => [...parsed.prose.join('\n').replace(/`[^`]*`/g, '').matchAll(/<(\/?[A-Za-z][\w-]*)/g)].map((m) => m[1]).filter((tag) => tag !== 'wbr' && tag !== 'br')
  compare('tag', tags(source), tags(target))
  const rows = (parsed) => parsed.prose.filter((line) => /^\s*\|/.test(line)).map((line) => `cells ${line.replace(/\\\||`[^`]*`/g, '').split('|').length}`)
  compare('table rows', rows(source), rows(target))
  const keys = (parsed) => [...parsed.front.matchAll(/^\s*(?:- )?("?@?\w+"?):/gm)].map((m) => m[1])
  compare('front matter key', keys(source), keys(target))
  const containers = (parsed) => parsed.prose.filter((line) => /^\s*:::/.test(line)).map((line) => line.trim().split(/\s+/).slice(0, 2).join(' '))
  compare('container', containers(source), containers(target))

  const english = new Set(source.prose.map((line) => line.trim()))
  for (const line of target.prose) {
    const text = plain(line.replace(/`[^`]*`/g, '')).trim()
    if (!line.startsWith('<<<') && english.has(line.trim()) && (text.match(/\b[a-z]{2,}\b/g) ?? []).length >= 4) problems.push(`still English: ${line.trim().slice(0, 90)}`)
  }
  const body = target.front + target.prose.join('\n').replace(/`[^`]*`/g, '')
  const reject = (pattern, why) => { const hit = body.match(pattern); if (hit) problems.push(`${why}: …${body.slice(Math.max(0, hit.index - 20), hit.index + 20).replace(/\n/g, ' ')}…`) }
  if (locale === 'ja') {
    reject(/サーバー/, 'write サーバ')
    reject(/[Ѐ-ӿ]/, 'Cyrillic')
    reject(/あなた/, 'avoid あなた')
  } else {
    reject(/[ёЁ]/, 'write е, not ё')
    reject(/[぀-ヿ㐀-鿿]/, 'CJK text')
    reject(/[“”„]/, 'use «»')
  }
  return problems
}

function fix(page, locale) {
  const path = join(DOCS, locale, page)
  if (!existsSync(path)) return false
  const before = readFileSync(path, 'utf8')
  const seen = new Map()
  const anchors = headings(parse(readFileSync(join(DOCS, page), 'utf8')).prose).map((match) => {
    const slug = match[3] ?? slugify(plain(match[2]))
    const times = seen.get(slug) ?? 0
    seen.set(slug, times + 1)
    return times ? `${slug}-${times}` : slug
  })
  const image = (url) => {
    const candidates = [
      url.replace(/-en(?=\.webp$)/, `-${locale}`),
      url.replace(/\/en(?=-\d\d\.webp$)/, `/${locale}`),
      url.replace(/(gallery\/(?:iphone|ipad))(?=-\d\d\.webp$)/, `$1-${locale}`),
      url.replace(/(?=\.webp$)/, `-${locale}`)
    ]
    return candidates.find((candidate) => candidate !== url && existsSync(join(DOCS, 'public', candidate))) ?? url
  }
  const route = (url) => /^\/(?!(?:zh|ja|ru)(?:\/|$)|\/)(?:$|#|(?:guide|platforms|core|privacy|terms|film)(?:[/#.]|$))/.test(url) ? `/${locale}${url}` : url

  const example = (line) => line.replace(/((?:examples(?:\/|%2F)|`)(?:rule|rewrite|reminder(?:-panel)?))-en(?=\.(?:txt|js))/g, `$1-${locale}`)

  let fence = null
  let index = 0
  let inFront = before.startsWith('---\n')
  const lines = before.split('\n').map((line, number) => {
    if (inFront) {
      if (number > 0 && line === '---') inFront = false
      return line
        .replace(/https:\/\/clash\.md(\/[^\s"]*)/g, (_, url) => `https://clash.md${url.startsWith('/screenshots/') ? image(url) : url === '/og-clash-en.png' ? `/og-clash-${locale}.png` : /^\/#(organization|website|app)$/.test(url) || (/^\s*url: /.test(line) && url === '/') ? url : route(url)}`)
        .replace(/^(\s*inLanguage: )en-US$/, `$1${LOCALES[locale]}`)
    }
    const mark = line.match(/^\s*(`{3,}|~{3,})(.*)$/)
    if (fence) {
      if (mark && mark[1].startsWith(fence) && !mark[2].trim()) fence = null
      return line
    }
    if (mark) { fence = mark[1]; return line }
    const heading = line.match(HEADING)
    if (heading) line = `${heading[1]} ${heading[2]} {#${anchors[index++]}}`
    return example(line)
      .replace(/(\]\()([^)\s]+)/g, (_, open, url) => open + (url.startsWith('/screenshots/') ? image(url) : route(url)))
      .replace(/((?:href|src)=")([^"]+)/g, (_, open, url) => open + (url.startsWith('/screenshots/') ? image(url) : route(url)))
      .replace(/<AppStoreBadge(?![^>]*locale=)/g, `<AppStoreBadge locale="${locale}"`)
      .replace(/<(ConfigFieldMatrix|MrsGuidance)(?![^>]*\slang=)/g, `<$1 lang="${locale}"`)
      .replace(/<(ConfigFieldMatrix|MrsGuidance)([^>]*)\slang="en"/g, `<$1$2 lang="${locale}"`)
  })
  const after = lines.join('\n')
  if (after !== before) writeFileSync(path, after)
  return after !== before
}

let failed = 0
for (const locale of only ? [only] : Object.keys(LOCALES)) {
  for (const page of pages().filter((page) => !wanted.length || wanted.includes(page))) {
    if (mode === 'fix') { if (fix(page, locale)) console.log(`fixed ${locale}/${page}`) } else if (mode === 'check') {
      const problems = check(page, locale)
      failed += problems.length
      for (const problem of problems) console.log(`${locale}/${page}: ${problem}`)
    } else { console.error('usage: node scripts/l10n.mjs check|fix [ja|ru] [page ...]'); process.exit(2) }
  }
}
if (mode === 'check') { console.log(`problems: ${failed}`); process.exit(failed ? 1 : 0) }
