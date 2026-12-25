// The site's languages: English at the root, the others under their own prefix.
export type SiteLocale = 'en' | 'zh' | 'ja' | 'ru'

export const localeOf = (lang: string): SiteLocale => {
  const code = lang.slice(0, 2)
  return code === 'zh' || code === 'ja' || code === 'ru' ? code : 'en'
}

export const localePath = (locale: SiteLocale, path: string) =>
  locale === 'en' ? path : `/${locale}${path}`
