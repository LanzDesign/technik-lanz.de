'use client'

import { useEffect, useRef, useState } from 'react'

const KEY = 'tl-consent-werbemittel'

function hatEinwilligung() {
  try { return localStorage.getItem(KEY) === 'ja' } catch { return false }
}

// Fügt den Werbemittel-Code erst nach Einwilligung ein und führt enthaltene Skripte aus.
export default function ConsentEmbed({ code, titel, klein = false }: { code: string; titel: string; klein?: boolean }) {
  const ziel = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const [aktiv, setAktiv] = useState(false)
  const [immer, setImmer] = useState(false)

  useEffect(() => {
    if (!aktiv || !ziel.current) return
    const el = ziel.current
    el.innerHTML = code
    el.querySelectorAll('script').forEach((alt) => {
      const neu = document.createElement('script')
      Array.from(alt.attributes).forEach((a) => neu.setAttribute(a.name, a.value))
      neu.text = alt.text
      alt.replaceWith(neu)
    })
    el.querySelectorAll('iframe').forEach((f) => f.setAttribute('loading', 'lazy'))
    el.querySelectorAll('a').forEach((a) => { a.setAttribute('rel', 'sponsored nofollow noopener'); a.setAttribute('target', '_blank') })
  }, [aktiv, code])

  useEffect(() => {
    const starten = () => {
      if (!hatEinwilligung() || !box.current) return
      const io = new IntersectionObserver((e) => {
        if (e[0].isIntersecting) { io.disconnect(); setAktiv(true) }
      }, { rootMargin: '300px' })
      io.observe(box.current)
      return () => io.disconnect()
    }
    const stop = starten()
    const neu = () => { if (hatEinwilligung()) setAktiv(true) }
    window.addEventListener('tl-consent', neu)
    return () => { stop?.(); window.removeEventListener('tl-consent', neu) }
  }, [])

  const laden = () => {
    if (immer) {
      try { localStorage.setItem(KEY, 'ja') } catch {}
      window.dispatchEvent(new Event('tl-consent'))
    }
    setAktiv(true)
  }

  return (
    <div ref={box} className={`wm ${klein ? 'wm-klein' : ''} ${aktiv ? 'wm-aktiv' : ''}`}>
      <div ref={ziel} className="wm-ziel" />
      {!aktiv && (
        <div className="wm-platz">
          <p>
            <strong>Ein Klick genügt:</strong> Der {titel} wird erst jetzt vom Anbieter geladen – zum Schutz Ihrer Daten.
            Dabei können Cookies gesetzt werden (<a href="/datenschutz/#vergleichsrechner">Datenschutz</a>).
          </p>
          <button type="button" className="btn" onClick={laden}>Vergleich jetzt starten</button>
          <label>
            <input type="checkbox" checked={immer} onChange={(e) => setImmer(e.target.checked)} /> Externe
            Vergleichsrechner künftig automatisch laden
          </label>
        </div>
      )}
    </div>
  )
}

export function Widerruf() {
  const [status, setStatus] = useState<string | null>(null)
  useEffect(() => { setStatus(hatEinwilligung() ? 'erteilt' : 'nicht erteilt') }, [])
  return (
    <p className="box">
      Status: <strong>{status ?? '…'}</strong>{' '}
      <button
        type="button"
        className="btn btn-line"
        onClick={() => { try { localStorage.removeItem(KEY) } catch {} setStatus('nicht erteilt') }}
      >
        Einwilligung widerrufen
      </button>
    </p>
  )
}
