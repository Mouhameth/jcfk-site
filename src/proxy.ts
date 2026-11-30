import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, hasLocale } from '@/i18n/config'

/** Choisit la langue d'après l'en-tête Accept-Language du navigateur. */
function preferredLocale(request: NextRequest) {
  const header = request.headers.get('accept-language') ?? ''
  for (const part of header.split(',')) {
    const code = part.split(';')[0].trim().slice(0, 2).toLowerCase()
    if (hasLocale(code)) return code
  }
  return defaultLocale
}

/** La racine « / » redirige vers /fr ou /en. Les autres adresses ne passent pas ici. */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone()
  url.pathname = `/${preferredLocale(request)}`
  const response = NextResponse.redirect(url, 307)
  response.headers.set('Vary', 'Accept-Language')
  return response
}

export const config = { matcher: ['/'] }
