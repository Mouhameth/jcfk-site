import Image from 'next/image'
import Link from 'next/link'
import logo from '@/assets/logo.png'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { site } from '@/lib/site'
import { MobileMenu } from './MobileMenu'

export function LanguageSwitch({ lang, t }: { lang: Locale; t: Dictionary['lang'] }) {
  return (
    <div className="langs" role="group" aria-label={t.label}>
      {(['fr', 'en'] as const).map((code) =>
        code === lang ? (
          <span key={code} aria-current="true">
            {code.toUpperCase()}
          </span>
        ) : (
          // scroll={false} : on reste à la même hauteur de page en changeant de langue.
          <Link
            key={code}
            href={`/${code}`}
            hrefLang={code}
            lang={code}
            aria-label={t[code]}
            scroll={false}
          >
            {code.toUpperCase()}
          </Link>
        ),
      )}
    </div>
  )
}

export function Header({ lang, t }: { lang: Locale; t: Dictionary }) {
  const links = [
    { href: '#ecole', label: t.nav.school },
    { href: '#programme', label: t.nav.program },
    { href: '#services', label: t.nav.services },
    { href: '#inscriptions', label: t.nav.enrolment },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#accueil" className="brand">
          <Image src={logo} alt="" className="brand__logo" sizes="52px" priority />
          <span className="brand__text">
            <span className="brand__name">{site.name}</span>
            <span className="brand__sub">{t.brandSub}</span>
          </span>
        </a>
        <nav className="nav" aria-label={t.nav.label}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header__actions">
          <LanguageSwitch lang={lang} t={t.lang} />
          <a href="#contact" className="header__cta">
            {t.hero.cta}
          </a>
          {/* Petits écrans : le menu et le bouton d'inscription passent dans un panneau dépliant. */}
          <MobileMenu
            links={links}
            cta={{ href: '#contact', label: t.hero.cta }}
            labels={{ open: t.nav.menu, close: t.nav.close }}
          />
        </div>
      </div>
    </header>
  )
}
