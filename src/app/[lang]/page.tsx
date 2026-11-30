import Image, { type StaticImageData } from 'next/image'
import { notFound } from 'next/navigation'
import classe from '@/assets/classe.jpg'
import cour from '@/assets/cour.jpg'
import creche from '@/assets/creche.jpg'
import eleves from '@/assets/eleves.jpg'
import hero from '@/assets/hero.jpg'
import informatique from '@/assets/informatique.jpg'
import jeux from '@/assets/jeux.jpg'
import { ContactForm } from '@/components/ContactForm'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Icon, type IconName } from '@/components/Icon'
import { hasLocale, type Locale } from '@/i18n/config'
import { getDictionary, type Dictionary } from '@/i18n/dictionaries'
import { site } from '@/lib/site'

const galleryImages: Record<string, StaticImageData> = {
  eleves,
  classe,
  jeux,
  creche,
  informatique,
  cour,
}

/** Données structurées pour les moteurs de recherche (schema.org). */
function structuredData(lang: Locale, t: Dictionary) {
  const hours = site.hours[lang]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Preschool', 'ChildCare'],
        '@id': `${site.url}/#school`,
        name: site.name,
        alternateName: site.legalName,
        description: t.meta.description,
        url: `${site.url}/${lang}`,
        logo: `${site.url}/icon-512.png`,
        image: `${site.url}/og.jpg`,
        telephone: site.phoneE164,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${site.address.street}, ${site.address.district}`,
          addressLocality: site.address.city,
          addressCountry: site.address.countryCode,
        },
        areaServed: site.address.city,
        availableLanguage: ['fr', 'en'],
        ...(hours ? { openingHours: hours } : {}),
      },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: t.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  }
}

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = getDictionary(lang)
  const hours = site.hours[lang]

  return (
    <>
      <script
        type="application/ld+json"
        // « < » est échappé pour qu'aucun texte ne puisse fermer la balise script.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(lang, t)).replace(/</g, '\\u003c'),
        }}
      />
      <a href="#contenu" className="skip">
        {t.skip}
      </a>
      <Header lang={lang} t={t} />

      <main id="contenu">
        <section id="accueil" className="hero">
          <div className="container hero__inner">
            <div className="hero__copy">
              <span className="badge">{t.hero.badge}</span>
              <h1>
                {t.hero.titleA} <em>{t.hero.titleB}</em>
              </h1>
              <p className="hero__text">{t.hero.text}</p>
              <div className="hero__cta">
                <a href="#contact" className="btn btn--gold">
                  {t.hero.cta}
                </a>
                <a href="#programme" className="btn btn--outline-light">
                  {t.hero.cta2}
                </a>
              </div>
            </div>
            <div className="hero__media">
              <Image
                src={hero}
                alt={t.hero.alt}
                className="hero__img"
                sizes="(max-width: 720px) 100vw, 500px"
                placeholder="blur"
                priority
              />
            </div>
          </div>
        </section>

        <section id="ecole" className="section">
          <div className="container split">
            <div>
              <p className="eyebrow">{t.school.eyebrow}</p>
              <h2 className="h2">{t.school.title}</h2>
              {t.school.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="values">
              {t.school.values.map((value) => (
                <div className="card" key={value.title}>
                  <p className="card__title">{value.title}</p>
                  <p>{value.text}</p>
                </div>
              ))}
              <div className="card card--wide">
                <Icon name="book" size={40} />
                <p>
                  <strong>{t.school.bilingualTitle}</strong>
                  <br />
                  {t.school.bilingualText}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="programme" className="section section--white">
          <div className="container">
            <div className="head center">
              <p className="eyebrow">{t.program.eyebrow}</p>
              <h2 className="h2">{t.program.title}</h2>
            </div>
            <div className="grid grid--4">
              {t.program.pillars.map((pillar) => (
                <div className="pillar" key={pillar.title}>
                  <span className="pillar__icon">
                    <Icon name={pillar.icon as IconName} />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="programmes" className="section section--white section--joined">
          <div className="container">
            <div className="head center">
              <p className="eyebrow">{t.annual.eyebrow}</p>
              <h2 className="h2">{t.annual.title}</h2>
              <p className="head__text">{t.annual.text}</p>
            </div>
            <div className="grid grid--3">
              {t.annual.items.map((plan) => (
                <div className="plan" key={plan.title}>
                  <h3>{plan.title}</h3>
                  <p className="plan__age">{plan.age}</p>
                  <ul>
                    {plan.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <div className="head head--narrow">
              <p className="eyebrow">{t.services.eyebrow}</p>
              <h2 className="h2">{t.services.title}</h2>
            </div>
            <div className="grid grid--3">
              {t.services.items.map((service) => (
                <div
                  className={service.featured ? 'service service--featured' : 'service'}
                  key={service.title}
                >
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  {service.note ? <p className="service__note">{service.note}</p> : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="journee" className="section section--white">
          <div className="container">
            <p className="eyebrow">{t.day.eyebrow}</p>
            <h2 className="h2">{t.day.title}</h2>
            <p className="day__intro">{t.day.text}</p>
            <ol className="grid grid--6" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {t.day.steps.map((step, index) => (
                <li className="moment" key={step.title}>
                  <span className="moment__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="galerie" className="section">
          <div className="container">
            <div className="head">
              <p className="eyebrow">{t.gallery.eyebrow}</p>
              <h2 className="h2">{t.gallery.title}</h2>
            </div>
            <div className="gallery">
              {t.gallery.items.map((item) => (
                <figure key={item.key}>
                  <Image
                    src={galleryImages[item.key]}
                    alt={item.alt}
                    className={item.key === 'eleves' ? 'gallery__photo' : undefined}
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 380px"
                  />
                  {item.caption ? <figcaption>{item.caption}</figcaption> : null}
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="inscriptions" className="section section--white">
          <div className="container">
            <div className="head center">
              <p className="eyebrow">{t.enrolment.eyebrow}</p>
              <h2 className="h2">{t.enrolment.title}</h2>
            </div>
            <ol className="grid grid--3" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {t.enrolment.steps.map((step, index) => (
                <li className="step" key={step.title}>
                  <span className="step__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="fee">
              <div>
                <p className="fee__label">{t.enrolment.fee.label}</p>
                <p className="fee__value">{t.enrolment.fee.value}</p>
                <p className="fee__note">{t.enrolment.fee.note}</p>
              </div>
              <a href="#contact" className="btn btn--gold">
                {t.enrolment.cta}
              </a>
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="faq">
            <p className="eyebrow">{t.faq.eyebrow}</p>
            <h2 className="h2">{t.faq.title}</h2>
            <div className="faq__list">
              {t.faq.items.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section section--navy">
          <div className="container contact">
            <div className="contact__info">
              <p className="eyebrow eyebrow--gold">{t.contact.eyebrow}</p>
              <h2 className="h2">{t.contact.title}</h2>
              <p className="contact__text">{t.contact.text}</p>
              <div className="channels">
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  className="channel channel--primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" />
                  <span className="channel__text">
                    <span className="channel__label">{t.contact.whatsapp}</span>
                    <span className="channel__value">{site.phoneDisplay}</span>
                  </span>
                </a>
                <a href={`tel:${site.phoneE164}`} className="channel">
                  <Icon name="phone" />
                  <span className="channel__text">
                    <span className="channel__label">{t.contact.phone}</span>
                    <span className="channel__value">{site.phoneDisplay}</span>
                  </span>
                </a>
                <a href="#formulaire" className="channel">
                  <Icon name="mail" />
                  <span className="channel__text">
                    <span className="channel__label">{t.contact.email}</span>
                    <span className="channel__value">{t.contact.emailCta}</span>
                  </span>
                </a>
              </div>
              <div className="contact__meta">
                <div>
                  <p className="meta__label">{t.contact.addressLabel}</p>
                  <p>
                    <strong>{site.address.district}</strong> — {site.address.street},{' '}
                    {t.contact.near}, {site.address.city}
                  </p>
                </div>
                {hours ? (
                  <div>
                    <p className="meta__label">{t.contact.hoursLabel}</p>
                    <p>{hours}</p>
                  </div>
                ) : null}
              </div>
            </div>
            <div id="formulaire" className="formcard">
              <ContactForm lang={lang} t={t.form} />
            </div>
          </div>
        </section>
      </main>

      <Footer t={t} />
    </>
  )
}
