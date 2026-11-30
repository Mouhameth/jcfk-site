import Image from 'next/image'
import logo from '@/assets/logo.png'
import type { Dictionary } from '@/i18n/dictionaries'
import { site } from '@/lib/site'

/** Année figée au build : le site est statique. */
const year = new Date().getFullYear()

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="footer">
      <div className="container footer__cols">
        <div className="footer__brand">
          <div className="footer__logo">
            <Image src={logo} alt="" sizes="68px" />
            <span className="brand__text">
              <span className="brand__name">{site.name}</span>
              <span className="brand__sub">{t.brandSub}</span>
            </span>
          </div>
          <p>
            {site.legalName}.
            <br />
            {t.footer.motto}
          </p>
        </div>
        <nav className="footer__col" aria-label={t.footer.site}>
          <p className="footer__title">{t.footer.site}</p>
          <a href="#ecole">{t.nav.school}</a>
          <a href="#programme">{t.nav.program}</a>
          <a href="#services">{t.nav.services}</a>
          <a href="#inscriptions">{t.nav.enrolment}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="footer__col footer__col--wide">
          <p className="footer__title">{t.nav.contact}</p>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
            {t.contact.whatsapp} : {site.phoneDisplay}
          </a>
          <a href={`tel:${site.phoneE164}`}>
            {t.contact.phone} : {site.phoneDisplay}
          </a>
          <a href="#formulaire">{t.footer.form}</a>
          <p>
            {site.address.district} — {site.address.street}, {t.contact.near}, {site.address.city}
          </p>
        </div>
      </div>
      <div className="container footer__bar">
        <span>
          © {year} {site.name} — {t.footer.rights}
        </span>
        <span>{t.footer.place}</span>
        <span>
          {t.footer.madeBy}{' '}
          {site.credit.url ? (
            <a href={site.credit.url} target="_blank" rel="noopener">
              {site.credit.name}
            </a>
          ) : (
            <strong>{site.credit.name}</strong>
          )}
        </span>
      </div>
    </footer>
  )
}
