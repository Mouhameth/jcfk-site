import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — Crèche et école maternelle`,
    short_name: site.name,
    start_url: '/fr',
    display: 'browser',
    background_color: '#FBF8F1',
    theme_color: '#0B1F4B',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
