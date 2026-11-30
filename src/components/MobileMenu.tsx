'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

type Props = {
  links: { href: string; label: string }[]
  cta: { href: string; label: string }
  labels: { open: string; close: string }
}

/** Menu des petits écrans : un bouton qui déplie les liens sous l'en-tête. */
export function MobileMenu({ links, cta, labels }: Props) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  // Ouvert : la touche Échap ou un appui en dehors du menu le referme.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <div className="menu" ref={root}>
      <button
        type="button"
        className="menu__btn"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name={open ? 'close' : 'menu'} size={22} />
      </button>
      {open ? (
        <nav id="menu-mobile" className="menu__panel" aria-label={labels.open}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a href={cta.href} className="btn btn--navy" onClick={close}>
            {cta.label}
          </a>
        </nav>
      ) : null}
    </div>
  )
}
