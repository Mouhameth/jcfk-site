import Link from 'next/link'

/** Affichée pour toute adresse inconnue. Bilingue : la langue n'est pas connue ici. */
export default function NotFound() {
  return (
    <main className="notfound">
      <h1 className="h2">Page introuvable · Page not found</h1>
      <p>
        Cette page n&apos;existe pas ou a été déplacée.
        <br />
        This page does not exist or has been moved.
      </p>
      <Link href="/fr" className="btn btn--navy">
        Accueil · Home
      </Link>
    </main>
  )
}
