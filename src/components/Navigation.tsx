'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import Icon from './Icon'

const LINKS: [string, string][] = [
  ['/', 'Startseite'],
  ['/#leistungen', 'Leistungen'],
  ['/ki-automatisierung/', 'KI-Automatisierung'],
  ['/projekte/', 'Projekte'],
  ['/ueber-uns/', 'Über mich'],
  ['/kontakt/', 'Kontakt'],
]
// Zusätzlich im mobilen Menü
const WEITERE: [string, string][] = [['/internet-handy/', 'Internet & Handy'], ['/it-hilfe/', 'IT-Hilfe'], ['/faq/', 'FAQ']]

// Desktop: Textleiste. Mobil: Telefon-Knopf + Hamburger-Menü mit großen Tippflächen.
export default function Navigation() {
  const [offen, setOffen] = useState(false)

  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOffen(false) }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [])
  useEffect(() => {
    document.body.style.overflow = offen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [offen])

  return (
    <>
      <nav className="nav-desk" aria-label="Hauptnavigation">
        {LINKS.filter(([p]) => p !== '/kontakt/').map(([p, t]) => <Link key={p} href={p}>{t}</Link>)}
      </nav>
      <a className="btn btn-klein top-cta" href="/kontakt/">Projekt besprechen</a>
      <a className="tel-knopf" href="tel:+491742638614" aria-label="Anrufen: 0174 263 8614"><Icon name="handy" size={20} /></a>
      <button type="button" className="burger" aria-expanded={offen} aria-controls="mobil-menue" aria-label={offen ? 'Menü schließen' : 'Menü öffnen'} onClick={() => setOffen(!offen)}>
        <span /><span /><span />
      </button>
      {offen && createPortal(
        <div id="mobil-menue" className="mobil-menue" role="dialog" aria-label="Menü">
          <nav aria-label="Mobile Navigation" onClick={() => setOffen(false)}>
            {[...LINKS, ...WEITERE].map(([p, t]) => <Link key={p} href={p}>{t}</Link>)}
          </nav>
          <a className="btn btn-gross btn-block" href="tel:+491742638614"><Icon name="handy" size={18} /> 0174 263 8614</a>
          <p className="klein">Kostenloses Erstgespräch · Rückmeldung in 24 h (Mo–Fr)</p>
        </div>,
        document.body
      )}
    </>
  )
}
