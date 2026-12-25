<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { ArrowUpRight, ChevronRight, Play, Share } from '@lucide/vue'
import { localeOf, localePath } from '../locale'

defineProps<{ mode: 'link' | 'page' }>()
const { lang, frontmatter } = useData()
const copy = {
  en: {
    watch: 'Watch the film', copied: 'Link copied', copyLink: 'Copy film link', film: 'Clash brand film',
    share: 'Share', failed: 'Playback unavailable.', download: 'Download film', posts: 'Original posts'
  },
  zh: {
    watch: '观看影片', copied: '链接已复制', copyLink: '复制影片链接', film: 'Clash 品牌短片',
    share: '分享', failed: '影片暂时无法播放。', download: '下载影片', posts: '查看原帖'
  },
  ja: {
    watch: 'ムービーを見る', copied: 'リンクをコピーしました', copyLink: 'ムービーのリンクをコピー', film: 'Clashブランドムービー',
    share: '共有', failed: '現在、ムービーを再生できません。', download: 'ムービーをダウンロード', posts: '元の投稿を見る'
  },
  ru: {
    watch: 'Смотреть фильм', copied: 'Ссылка скопирована', copyLink: 'Скопировать ссылку на фильм', film: 'Фильм о Clash',
    share: 'Поделиться', failed: 'Не удалось воспроизвести фильм.', download: 'Скачать фильм', posts: 'Исходные публикации'
  }
} as const
const locale = computed(() => localeOf(lang.value))
const t = computed(() => copy[locale.value])
const filmPath = computed(() => withBase(localePath(locale.value, '/film')))
const poster = withBase('/media/film/poster.webp')
const movie = withBase('/media/film/jieguo.mp4')
const player = ref<HTMLVideoElement>()
const active = ref(false)
const failed = ref(false)
const shareStatus = ref('')

async function play() {
  failed.value = false
  active.value = true
  await nextTick()
  player.value?.focus({ preventScroll: true })
  try {
    await player.value?.play()
  } catch (error) {
    // Leave native controls available if the browser requires another tap.
    if (error instanceof DOMException && error.name === 'NotSupportedError') failed.value = true
  }
}

async function share() {
  const url = new URL(filmPath.value, window.location.origin).href
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url })
      return
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
    }
  }
  try {
    await navigator.clipboard.writeText(url)
    shareStatus.value = t.value.copied
    setTimeout(() => { shareStatus.value = '' }, 2200)
  } catch {
    window.prompt(t.value.copyLink, url)
  }
}
</script>

<template>
  <a v-if="mode === 'link'" class="film-trigger" :href="filmPath">
    <span class="film-thumb" aria-hidden="true">
      <img :src="withBase('/media/film/thumb.webp')" alt="" width="256" height="144">
      <Play fill="currentColor" :size="19" :stroke-width="1.5" />
    </span>
    <span class="film-caption">
      <span>{{ t.watch }} <ChevronRight :size="14" aria-hidden="true" /></span>
      <time datetime="PT30S">00:30</time>
    </span>
  </a>

  <section v-else class="film film--page" :aria-label="t.film">
    <header class="film-heading">
      <h1>{{ frontmatter.title }}</h1>
      <div class="film-tools">
        <time datetime="PT30S">00:30</time>
        <button type="button" class="film-link" @click="share">
          <Share :size="19" aria-hidden="true" />
          <span aria-live="polite">{{ shareStatus || t.share }}</span>
        </button>
      </div>
    </header>
    <div class="film-media">
      <p v-if="failed" role="alert">
        {{ t.failed }}
        <a :href="movie" download>{{ t.download }}</a>
      </p>
      <video v-else-if="active" ref="player" :src="movie" :poster="poster" controls playsinline
        :aria-label="t.watch" @error="failed = true">
        <track kind="subtitles" label="中文 / English" srclang="zh" :src="withBase('/media/film/jieguo.vtt')" default>
      </video>
      <template v-else>
        <img :src="poster" alt="" width="1920" height="1080" fetchpriority="high">
        <button type="button" class="film-poster" :aria-label="t.watch" @click="play">
          <Play fill="currentColor" :stroke-width="1.5" aria-hidden="true" />
        </button>
      </template>
    </div>

    <div class="manifesto">
      <slot />
    </div>
    <nav class="film-posts" :aria-label="t.posts">
      <a href="https://x.com/ClashbyClash/status/2134555801775968624" target="_blank" rel="noopener noreferrer">
        X <ArrowUpRight :size="15" aria-hidden="true" />
      </a>
      <a href="https://t.me/clashbyclash/199" target="_blank" rel="noopener noreferrer">
        Telegram <ArrowUpRight :size="15" aria-hidden="true" />
      </a>
    </nav>
  </section>
</template>

<style scoped>
.film {
  width: min(92%, 1192px);
  margin: 0 auto;
  padding-top: clamp(32px, 4.4vw, 68px);
}
.film-heading,
.film-tools,
.film-posts,
.film-posts a,
.film-link {
  display: flex;
  align-items: center;
}
.film-heading {
  justify-content: space-between;
  gap: 12px;
  margin: 0 1% clamp(18px, 2.6vw, 36px);
}
.film .film-heading h1 {
  border: 0;
  margin: 0;
  padding: 0;
  line-height: 1.18;
  font-size: clamp(26px, 3.7vw, 52px);
  font-weight: 700;
  letter-spacing: -.035em;
  color: var(--vp-c-text-1);
}
.film-tools {
  gap: clamp(20px, 2.6vw, 42px);
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.film-link,
.film .film-link {
  display: inline-flex;
  justify-content: center;
  min-height: 44px;
  gap: 7px;
  color: var(--vp-c-brand-2);
  font-size: 17px;
  font-weight: 500;
  text-decoration: none;
  line-height: 1.35;
}
.film-link:hover,
.film-posts a:hover { text-decoration: underline; text-underline-offset: 4px; }
a.film-trigger {
  display: inline-flex;
  align-items: center;
  justify-self: center;
  gap: 10px;
  min-height: 48px;
  margin-inline: 6px;
  border-radius: 9px;
  text-align: left;
  text-decoration: none;
}
.film-thumb {
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 9px;
  background: #13162b;
  width: 80px;
  aspect-ratio: 16 / 9;
}
.film-thumb img, .film-thumb svg { grid-area: 1 / 1; }
.film-thumb img { width: 100%; height: auto; margin: 0; }
.film-thumb svg {
  color: #17172b;
  background: rgb(255 255 255 / 92%);
  border-radius: 50%;
  padding: 4px 3px 4px 5px;
}
.film-caption { display: grid; gap: 2px; line-height: 1.3; }
.film-caption span {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 600;
}
.film-caption time { font-size: 12px; font-variant-numeric: tabular-nums; color: var(--vp-c-text-2); }
.film-trigger:hover .film-caption span,
.film-trigger:focus-visible .film-caption span { color: var(--vp-c-brand-2); }
.film-media {
  position: relative;
  display: grid;
  width: 100%;
  aspect-ratio: 16/9;
  overflow: hidden;
  place-items: center;
  border-radius: clamp(14px, 2vw, 26px);
  background: #13162b;
}
.film-media img,
.film-media video,
.film-poster { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; }
.film-media video { background: black; object-fit: contain; }
.film-media p { color: white; text-align: center; }
.film-media p a { color: #66b7ff; }
.film-poster { display: grid; place-items: center; }
.film-poster:focus-visible { outline-offset: -4px; border-radius: inherit; }
.film-poster::before {
  content: '';
  grid-area: 1 / 1;
  width: clamp(56px, 8vw, 106px);
  aspect-ratio: 1;
  background: rgb(255 255 255 / 87%);
  backdrop-filter: blur(16px);
  border-radius: 50%;
}
.film-poster svg {
  grid-area: 1 / 1;
  position: relative;
  width: clamp(21px, 3vw, 40px);
  height: auto;
  color: #1d1d2a;
  transform: translateX(5%);
}
@media (prefers-reduced-motion: no-preference) {
  .film-poster::before { transition: transform .25s, background .25s; }
  .film-poster:hover::before { transform: scale(1.065); background: white; }
}
.manifesto {
  text-align: center;
  margin: clamp(50px, 7vw, 110px) auto clamp(36px, 5vw, 76px);
  color: var(--vp-c-text-2);
  font-size: clamp(17px, 2.1vw, 28px);
  line-height: 1.7;
  font-weight: 500;
  letter-spacing: -.015em;
  text-wrap: balance;
}
.manifesto :slotted(p) { margin: 0 auto 1.45em; max-width: 34em; }
.manifesto :deep(p span) { display: block; }
.manifesto :slotted(strong),
.manifesto :slotted(em) {
  display: block;
  font-style: normal;
  color: var(--vp-c-text-1);
  font-size: 1.46em;
  font-weight: 700;
  margin-top: 1.45em;
}
.manifesto :slotted(em) { margin: .9em auto 0; font-size: 1.85em; color: var(--vp-c-brand-1); }
.film-posts {
  border-top: 1px solid var(--vp-c-divider);
  padding: 24px 0;
  justify-content: center;
  gap: 36px;
}
.film-posts a { color: var(--vp-c-text-2); font-size: 15px; min-height: 44px; gap: 4px; }
@media (max-width: 700px) {
  .film-heading { flex-direction: column; align-items: start; gap: 4px; margin-bottom: 10px; }
  .film-tools { width: 100%; justify-content: space-between; font-size: 14px; }
  .film .film-tools .film-link { font-size: 15px; }
  .manifesto { width: 96%; }
}
</style>
