/**
 * Mail reçu par l'école quand un parent envoie le formulaire.
 * Il reprend l'identité du site : bleu marine, or, fond ivoire, titres en serif.
 * Mise en page en tableaux et styles « en ligne » : c'est ce que les messageries affichent fidèlement.
 */

export type ContactEmailInput = {
  name: string
  email: string
  phone: string
  service: string
  message: string
  /** Langue du site utilisée par le parent : 'fr' ou 'en'. */
  lang: string
  siteUrl: string
  receivedAt?: Date
}

const navy = '#0b1f4b'
const navyDeep = '#07153a'
const gold = '#e3b93c'
const goldSoft = '#f1cf63'
const goldLine = '#d4af37'
const goldInk = '#7a5c00'
const ivory = '#fbf8f1'
const line = '#e7e0cf'

const serif = "'Playfair Display', Georgia, 'Times New Roman', serif"
const sans = "'Nunito Sans', 'Segoe UI', Helvetica, Arial, sans-serif"

export const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'Africa/Dakar',
  }).format(date)

const label = (text: string) =>
  `<td style="padding:12px 16px 12px 0;border-bottom:1px solid ${line};font-family:${sans};font-size:11px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:${goldInk};white-space:nowrap;vertical-align:top;">${text}</td>`

const value = (html: string) =>
  `<td style="padding:12px 0;border-bottom:1px solid ${line};font-family:${sans};font-size:16px;line-height:1.5;color:${navy};vertical-align:top;">${html}</td>`

const link = (href: string, text: string) =>
  `<a href="${escapeHtml(href)}" style="color:${navy};font-weight:700;text-decoration:underline;">${escapeHtml(text)}</a>`

export function contactEmailHtml(input: ContactEmailInput): string {
  const { name, email, phone, service, message, lang, siteUrl } = input
  const firstName = name.split(/\s+/)[0] || name
  const telHref = phone.replace(/[^0-9+]/g, '')
  const host = siteUrl.replace(/^https?:\/\//, '')
  const preview = message.replace(/\s+/g, ' ').slice(0, 140)

  const rows = [
    `<tr>${label('E-mail')}${value(link(`mailto:${email}`, email))}</tr>`,
    `<tr>${label('Téléphone')}${value(phone && telHref ? link(`tel:${telHref}`, phone) : '—')}</tr>`,
    `<tr>${label('Reçu le')}${value(escapeHtml(formatDate(input.receivedAt ?? new Date())))}</tr>`,
    `<tr>${label('Langue')}${value(lang === 'en' ? 'Anglais (version EN du site)' : 'Français (version FR du site)')}</tr>`,
  ].join('')

  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>Nouveau message — J.C.F.K</title>
</head>
<body style="margin:0;padding:0;background:${ivory};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${ivory};">${escapeHtml(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${ivory};">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">

<tr><td style="background:${navy};border-radius:22px 22px 0 0;border-bottom:3px solid ${goldLine};padding:28px 36px;">
  <div style="font-family:${serif};font-size:30px;font-weight:800;letter-spacing:3px;line-height:1.1;color:#ffffff;">J.C.F.K</div>
  <div style="margin-top:8px;font-family:${sans};font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:${goldSoft};">Crèche · École maternelle</div>
</td></tr>

<tr><td style="background:#ffffff;border-left:1px solid ${line};border-right:1px solid ${line};padding:36px 36px 8px;">
  <div style="font-family:${sans};font-size:12px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:${goldInk};">Nouveau message du site</div>
  <div style="margin-top:10px;font-family:${serif};font-size:32px;font-weight:800;line-height:1.15;color:${navy};">${escapeHtml(name)}</div>
  <div style="margin-top:16px;">
    <span style="display:inline-block;border:1.5px solid ${gold};border-radius:999px;padding:5px 14px;font-family:${sans};font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:${goldInk};">${escapeHtml(service || 'Contact')}</span>
  </div>
</td></tr>

<tr><td style="background:#ffffff;border-left:1px solid ${line};border-right:1px solid ${line};padding:20px 36px 0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${line};">${rows}</table>
</td></tr>

<tr><td style="background:#ffffff;border-left:1px solid ${line};border-right:1px solid ${line};padding:28px 36px 0;">
  <div style="font-family:${sans};font-size:11px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:${goldInk};">Message</div>
  <div style="margin-top:10px;background:${ivory};border-left:4px solid ${goldLine};border-radius:0 14px 14px 0;padding:20px 22px;font-family:${sans};font-size:16px;line-height:1.65;color:${navy};white-space:pre-wrap;word-break:break-word;">${escapeHtml(message)}</div>
</td></tr>

<tr><td align="center" style="background:#ffffff;border-left:1px solid ${line};border-right:1px solid ${line};padding:32px 36px 36px;">
  <a href="${escapeHtml(`mailto:${email}`)}" style="display:inline-block;background:${navy};border-radius:999px;padding:15px 30px;font-family:${sans};font-size:16px;font-weight:800;color:#ffffff;text-decoration:none;">Répondre à ${escapeHtml(firstName)}</a>
  <div style="margin-top:14px;font-family:${sans};font-size:13px;line-height:1.5;color:#5b6788;">Vous pouvez aussi répondre directement à ce mail.</div>
</td></tr>

<tr><td style="background:${navyDeep};border-top:3px solid ${goldLine};border-radius:0 0 22px 22px;padding:22px 36px;font-family:${sans};font-size:13px;line-height:1.6;color:#d5dbea;">
  Message envoyé depuis le formulaire de contact de <a href="${escapeHtml(siteUrl)}" style="color:#ffffff;font-weight:700;text-decoration:none;">${escapeHtml(host)}</a>.<br>
  <span style="color:${goldSoft};">Jardin de Confiance pour l'éveil de l'Enfant — Almadies, Dakar</span>
</td></tr>

</table>
</td></tr>
</table>
</body>
</html>`
}

/** Version texte, pour les messageries qui n'affichent pas le HTML. */
export function contactEmailText(input: ContactEmailInput): string {
  const { name, email, phone, service, message, lang } = input
  return [
    'J.C.F.K — Nouveau message du site',
    '',
    `Nom : ${name}`,
    `E-mail : ${email}`,
    `Téléphone : ${phone || '—'}`,
    `Demande : ${service || 'Contact'}`,
    `Reçu le : ${formatDate(input.receivedAt ?? new Date())}`,
    `Langue du site : ${lang.toUpperCase()}`,
    '',
    'Message :',
    message,
    '',
    'Répondez directement à ce mail pour écrire à cette personne.',
  ].join('\n')
}
