export const locales = ['fr', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value)

/** Balises de langue complètes, pour Open Graph et hreflang. */
export const ogLocale: Record<Locale, string> = { fr: 'fr_SN', en: 'en_US' }
