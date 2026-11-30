'use server'

import { headers } from 'next/headers'
import { Resend } from 'resend'
import { hasLocale, defaultLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { contactSchema, type ContactField, type ContactState } from '@/lib/contact'
import { contactEmailHtml, contactEmailText } from '@/lib/contact-email'
import { isRateLimited } from '@/lib/rate-limit'
import { site } from '@/lib/site'

/** Retire les retours à la ligne : évite l'injection d'en-têtes dans l'objet du mail. */
const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim()

const text = (formData: FormData, key: string) => {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const langValue = text(formData, 'lang')
  const lang = hasLocale(langValue) ? langValue : defaultLocale
  const t = getDictionary(lang).form

  const values = {
    name: text(formData, 'name'),
    email: text(formData, 'email'),
    phone: text(formData, 'phone'),
    service: text(formData, 'service'),
    message: text(formData, 'message'),
  }

  // Champ piège : un humain ne le voit pas. S'il est rempli, on fait comme si tout allait bien.
  if (text(formData, 'jcfk_piege') !== '') {
    console.warn('[contact] Champ piège rempli : message ignoré (robot, ou remplissage automatique du navigateur).')
    return { status: 'success' }
  }

  const parsed = contactSchema.safeParse(values)
  if (!parsed.success) {
    const errors: Partial<Record<ContactField, string>> = {}
    for (const issue of parsed.error.issues) {
      const field = issue.path[0]
      if (field === 'name' || field === 'email' || field === 'phone' || field === 'message') {
        errors[field] ??= t.errors[field]
      }
    }
    console.warn('[contact] Formulaire refusé, champs invalides :', Object.keys(errors).join(', '))
    return { status: 'error', message: t.errors.invalid, errors, values }
  }

  const requestHeaders = await headers()
  const ip =
    requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    requestHeaders.get('x-real-ip') ||
    'unknown'
  // Le plafond global couvre le cas où l'adresse IP est falsifiée (en-tête x-forwarded-for) :
  // au plus 30 envois par 10 minutes, toutes adresses confondues.
  if (isRateLimited(`ip:${ip}`) || isRateLimited('global', 30)) {
    console.warn('[contact] Limite d’envois atteinte.')
    return { status: 'error', message: t.errors.rate, values }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !to || !from) {
    console.error('[contact] RESEND_API_KEY, CONTACT_TO_EMAIL ou CONTACT_FROM_EMAIL manquant.')
    return { status: 'error', message: t.errors.server, values }
  }

  const data = parsed.data
  const email = { ...data, lang, siteUrl: site.url }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from,
      to: to.split(',').map((address) => address.trim()),
      replyTo: data.email,
      subject: oneLine(`[JCFK] ${data.service || 'Contact'} — ${data.name}`).slice(0, 180),
      text: contactEmailText(email),
      html: contactEmailHtml(email),
    })
    if (error) {
      console.error('[contact] Resend a refusé l’envoi :', error)
      return { status: 'error', message: t.errors.server, values }
    }
  } catch (cause) {
    console.error('[contact] Échec de l’envoi :', cause)
    return { status: 'error', message: t.errors.server, values }
  }

  console.info('[contact] Message transmis à Resend.')
  return { status: 'success' }
}
