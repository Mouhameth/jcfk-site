import type { MetadataRoute } from 'next'
import { locales } from '@/i18n/config'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}`]))
  return locales.map((lang) => ({
    url: `${site.url}/${lang}`,
    changeFrequency: 'monthly',
    priority: lang === 'fr' ? 1 : 0.9,
    alternates: { languages },
  }))
}
