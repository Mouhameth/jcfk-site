/**
 * Informations de l'école, à un seul endroit.
 * Les champs laissés vides ('') ne sont pas affichés sur le site.
 */
export const site = {
  name: 'J.C.F.K',
  legalName: "Jardin de Confiance pour l'éveil de l'Enfant",
  /** URL publique du site, sans barre finale. Définie par NEXT_PUBLIC_SITE_URL. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  phoneDisplay: '77 646 67 10',
  phoneE164: '+221776466710',
  /** Numéro WhatsApp au format international, sans « + ». */
  whatsapp: '221776466710',
  address: {
    district: 'Almadies',
    street: 'Villa N° 09B, rue Philip Morris',
    city: 'Dakar',
    countryCode: 'SN',
  },
  /** Horaires d'ouverture, ex. { fr: 'Lundi – vendredi, 7h30 – 18h', en: 'Monday – Friday, 7:30am – 6pm' } */
  hours: { fr: '', en: '' },
  /** Entreprise qui a réalisé le site (bas du pied de page). Si `url` est vide, le nom s'affiche sans lien. */
  credit: { name: 'softsn', url: 'https://softsn.com' },
} as const
