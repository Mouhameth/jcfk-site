const paths = {
  person: 'M12 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM5 9l7 2 7-2M12 11v5m0 0l-3 6m3-6l3 6',
  laptop: 'M5 5h14v10H5zM2 19h20',
  chat: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
  book: 'M3 5h6a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H3zM21 5h-6a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H21z',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  whatsapp:
    'M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.7zM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.8-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  check: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l3 3 5-6',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  send: 'M21 3L10 14M21 3l-6.5 18-4.5-7-7-4.5z',
} as const

export type IconName = keyof typeof paths

/** Icône décorative au trait ; le texte voisin porte le sens. */
export function Icon({ name, size = 28 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* pathLength={1} : longueur normalisée, pour l'animation de tracé en CSS. */}
      <path d={paths[name]} pathLength={1} />
    </svg>
  )
}
