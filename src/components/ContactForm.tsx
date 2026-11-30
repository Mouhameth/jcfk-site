'use client'

import { useActionState, useState } from 'react'
import { sendContact } from '@/app/actions/contact'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { initialContactState, type ContactField } from '@/lib/contact'
import { Icon } from './Icon'

export function ContactForm({ lang, t }: { lang: Locale; t: Dictionary['form'] }) {
  const [state, formAction, pending] = useActionState(sendContact, initialContactState)
  // Après un envoi réussi, « Écrire un autre message » réaffiche un formulaire vide.
  const [dismissed, setDismissed] = useState<object | null>(null)

  if (state.status === 'success' && dismissed !== state) {
    return (
      <div className="form-success" role="status">
        <Icon name="check" size={52} />
        <h3>{t.successTitle}</h3>
        <p>{t.successText}</p>
        <button type="button" className="btn btn--outline" onClick={() => setDismissed(state)}>
          {t.again}
        </button>
      </div>
    )
  }

  const values = state.status === 'error' ? state.values : undefined
  const errors = state.status === 'error' ? (state.errors ?? {}) : {}
  const invalid = (field: ContactField) =>
    errors[field] ? { 'aria-invalid': true, 'aria-describedby': `${field}-error` } : {}
  const errorText = (field: ContactField) =>
    errors[field] ? (
      <span className="field__error" id={`${field}-error`}>
        {errors[field]}
      </span>
    ) : null

  return (
    <form action={formAction} className="form">
      <h3>{t.title}</h3>
      <p className="form__intro">{t.intro}</p>

      {state.status === 'error' && state.message ? (
        <p className="form__alert" role="alert">
          {state.message}
        </p>
      ) : null}

      <input type="hidden" name="lang" value={lang} />
      <div className="hp" aria-hidden="true">
        {/* Champ piège. Son nom et son libellé évitent tout ce qu'un navigateur ou un gestionnaire
            de mots de passe pourrait remplir automatiquement (un champ « website » l'était). */}
        <label>
          Ne pas remplir / Leave empty
          <input
            type="text"
            name="jcfk_piege"
            tabIndex={-1}
            autoComplete="off"
            data-1p-ignore
            data-lpignore="true"
            data-bwignore
            data-form-type="other"
            defaultValue=""
          />
        </label>
      </div>

      <label className="field">
        {t.name}
        <span className="field__control">
          <Icon name="user" size={18} />
          <input
            type="text"
            name="name"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            defaultValue={values?.name}
            {...invalid('name')}
          />
        </span>
        {errorText('name')}
      </label>

      <div className="form__row">
        <label className="field">
          {t.email}
          <span className="field__control">
            <Icon name="mail" size={18} />
            <input
              type="email"
              name="email"
              required
              maxLength={200}
              autoComplete="email"
              defaultValue={values?.email}
              {...invalid('email')}
            />
          </span>
          {errorText('email')}
        </label>
        <label className="field">
          {t.phone}
          <span className="field__control">
            <Icon name="phone" size={18} />
            <input
              type="tel"
              name="phone"
              maxLength={30}
              autoComplete="tel"
              defaultValue={values?.phone}
              {...invalid('phone')}
            />
          </span>
          {errorText('phone')}
        </label>
      </div>

      <label className="field">
        {t.service}
        <span className="field__control">
          <Icon name="list" size={18} />
          <select name="service" defaultValue={values?.service ?? t.services[0]}>
            {t.services.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </span>
      </label>

      <label className="field">
        {t.message}
        <span className="field__control">
          <Icon name="chat" size={18} />
          <textarea
            name="message"
            rows={4}
            required
            minLength={10}
            maxLength={4000}
            defaultValue={values?.message}
            {...invalid('message')}
          />
        </span>
        {errorText('message')}
      </label>

      <button type="submit" className="btn btn--navy" disabled={pending}>
        {pending ? t.sending : t.submit}
        <Icon name="send" size={20} />
      </button>
    </form>
  )
}
