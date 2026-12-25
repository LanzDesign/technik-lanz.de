'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Icon from './Icon'

// Der Versand läuft über einen eigenen kleinen Dienst, der serverseitig prüft und per SMTP sendet.
const API = 'https://bibel.fecg-lahr-app.de/technik-lanz-kontakt'
const MAIL_RE = /^[^@\s<>",;]+@[^@\s<>",;]+\.[^@\s<>",;]{2,}$/

const LEISTUNGEN: [string, string][] = [
  ['ki', 'KI-Automatisierung'], ['software', 'Individuelle Softwareentwicklung'], ['web', 'Webentwicklung'],
  ['api', 'Schnittstellen und API-Integration'], ['prozess', 'Digitale Prozessoptimierung'], ['beratung', 'Technische Beratung'], ['sonstiges', 'Etwas anderes'],
]

type Status = 'bereit' | 'sendet' | 'erfolg' | 'fehler'

export default function Anfrage({ vorgabe = '' }: { vorgabe?: string }) {
  const t0 = useRef(0)
  const [status, setStatus] = useState<Status>('bereit')
  const [fehler, setFehler] = useState('')
  useEffect(() => { t0.current = Date.now() }, [])

  async function senden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const d = new FormData(f)
    const g = (k: string) => String(d.get(k) ?? '').trim()
    if (!g('name')) return fehlerZeigen('Bitte geben Sie Ihren Namen an.')
    if (!MAIL_RE.test(g('email'))) return fehlerZeigen('Bitte geben Sie eine gültige E-Mail-Adresse an.')
    if (!g('leistung')) return fehlerZeigen('Bitte wählen Sie eine Leistung aus.')
    if (g('nachricht').length < 20) return fehlerZeigen('Bitte beschreiben Sie Ihr Projekt in mindestens 20 Zeichen.')
    if (!d.get('einwilligung')) return fehlerZeigen('Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.')
    setStatus('sendet'); setFehler('')
    try {
      const r = await fetch(API, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: g('name'), unternehmen: g('unternehmen'), email: g('email'), leistung: g('leistung'), nachricht: g('nachricht'),
          budget: g('budget'), start: g('start'), einwilligung: true, webseite: g('webseite'), t0: t0.current,
        }),
      })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) return fehlerZeigen(j.fehler || 'Das Senden hat nicht geklappt. Bitte rufen Sie an oder schreiben Sie an info@technik-lanz.de.')
      setStatus('erfolg'); f.reset()
    } catch {
      fehlerZeigen('Keine Verbindung. Bitte versuchen Sie es erneut oder schreiben Sie an info@technik-lanz.de.')
    }
  }
  function fehlerZeigen(t: string) { setFehler(t); setStatus('fehler') }

  if (status === 'erfolg') {
    return (
      <div className="anfrage-ok" role="status">
        <span className="badge"><Icon name="check" size={22} /></span>
        <h3>Vielen Dank, Ihre Anfrage ist eingegangen.</h3>
        <p>Ich melde mich werktags innerhalb von 24 Stunden bei Ihnen. Eine Bestätigung ist unterwegs an Ihre E-Mail-Adresse. Wenn es eilt, rufen Sie gern an: <a href="tel:+491742638614">0174 263 8614</a>.</p>
        <button type="button" className="btn btn-line" onClick={() => setStatus('bereit')}>Weitere Anfrage senden</button>
      </div>
    )
  }
  return (
    <form className="anfrage-form" onSubmit={senden} noValidate aria-describedby="anfrage-status">
      <div className="feld-paar">
        <label>Name *<input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>Unternehmen<input name="unternehmen" autoComplete="organization" maxLength={160} /></label>
      </div>
      <label>E-Mail-Adresse *<input name="email" type="email" autoComplete="email" inputMode="email" required maxLength={200} /></label>
      <label>Gewünschte Leistung *
        <select name="leistung" required defaultValue={vorgabe}>
          <option value="" disabled>Bitte auswählen</option>
          {LEISTUNGEN.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>
      </label>
      <label>Projektbeschreibung *<textarea name="nachricht" rows={5} required minLength={20} maxLength={5000} placeholder="Was soll die Lösung leisten? Welche Programme oder Abläufe sind beteiligt?" /></label>
      <div className="feld-paar">
        <label>Budgetrahmen (optional)
          <select name="budget" defaultValue="">
            <option value="">Keine Angabe</option><option value="unklar">Noch unklar</option><option value="bis5">bis 5.000 €</option>
            <option value="5-15">5.000 – 15.000 €</option><option value="15-40">15.000 – 40.000 €</option><option value="ueber40">über 40.000 €</option>
          </select>
        </label>
        <label>Gewünschter Start (optional)
          <select name="start" defaultValue="">
            <option value="">Keine Angabe</option><option value="schnell">So bald wie möglich</option><option value="1-3">In 1 bis 3 Monaten</option>
            <option value="spaeter">Später</option><option value="offen">Offen</option>
          </select>
        </label>
      </div>
      <div className="honig" aria-hidden="true"><label>Webseite<input name="webseite" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="einwilligung">
        <input type="checkbox" name="einwilligung" required />
        <span>Ich stimme zu, dass meine Angaben zur Bearbeitung der Anfrage verarbeitet werden. Mehr in der <Link href="/datenschutz/">Datenschutzerklärung</Link>. *</span>
      </label>
      <p id="anfrage-status" className={`anfrage-meldung ${status === 'fehler' ? 'fehler' : ''}`} role="alert" aria-live="polite">{fehler}</p>
      <button className="btn btn-gross btn-block" type="submit" disabled={status === 'sendet'}>
        {status === 'sendet' ? 'Wird gesendet …' : 'Lassen Sie uns Ihr Projekt besprechen'} <Icon name="pfeil" size={18} />
      </button>
      <p className="klein">Kostenlos und unverbindlich. Rückmeldung werktags innerhalb von 24 Stunden.</p>
    </form>
  )
}
