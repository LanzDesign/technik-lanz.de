'use client'

import { useMemo, useState } from 'react'
import Icon from './Icon'

// Kleine Demonstrationen. Alles läuft nur im Browser (Arbeitsspeicher der Seite):
// nichts wird gesendet, gespeichert oder in Cookies/LocalStorage abgelegt. Beim Neuladen ist alles weg.

const BSP_ANFRAGE = `Guten Tag,

unsere Buchhaltung kopiert jede Woche Rechnungsdaten von Hand in eine Excel-Liste und das kostet uns viel Zeit. Können Sie uns ein Angebot für eine Automatisierung machen? Es ist etwas eilig, wir würden gern noch diesen Monat starten.

Erreichbar bin ich unter 0171 2345678 oder anna.beispiel@firma-beispiel.de.

Viele Grüße
Anna Beispiel`

const BSP_RECHNUNG = `Muster GmbH
Rechnung
Rechnungsnummer: RE-2026-0412
Rechnungsdatum: 15.12.2026
Leistung: Wartung Server, 3 Stunden
Nettobetrag: 270,00 EUR
Umsatzsteuer 19 %: 51,30 EUR
Gesamtbetrag: 321,30 EUR
Zahlbar bis 29.12.2026 auf IBAN DE02 1203 0000 0000 2020 51
USt-IdNr.: DE123456789`

type Art = { name: string; woerter: RegExp; antwort: string }
const ARTEN: Art[] = [
  { name: 'Störung / Support', woerter: /störung|fehler|funktioniert nicht|defekt|ausfall|kaputt|geht nicht/i, antwort: 'vielen Dank für Ihre Nachricht. Ich schaue mir die Störung an und melde mich so schnell wie möglich. Bitte schildern Sie kurz, seit wann das Problem besteht und was zuletzt geändert wurde.' },
  { name: 'Angebotsanfrage', woerter: /angebot|preis|kosten|kostenvoranschlag|was kostet/i, antwort: 'vielen Dank für Ihre Anfrage. Gern erstelle ich Ihnen ein Angebot. Dafür würde ich in einem kurzen Telefonat die Eckdaten klären (10 bis 15 Minuten, kostenlos). Wann passt es Ihnen am besten?' },
  { name: 'Rechnung / Zahlung', woerter: /rechnung|zahlung|mahnung|überweisung|zahlungsziel/i, antwort: 'vielen Dank für Ihre Nachricht zur Rechnung. Ich prüfe den Vorgang und melde mich zeitnah mit einer Rückmeldung.' },
  { name: 'Terminwunsch', woerter: /termin|vorbeikommen|besuch|treffen|vor ort|rückruf/i, antwort: 'vielen Dank für Ihre Anfrage. Gern vereinbare ich einen Termin. Welche Tage und Uhrzeiten passen Ihnen in den nächsten Wochen?' },
  { name: 'Beschwerde', woerter: /beschwerde|reklamation|unzufrieden|kündigung|kündigen/i, antwort: 'vielen Dank für Ihre offene Rückmeldung. Ich nehme sie ernst, prüfe den Sachverhalt und melde mich persönlich bei Ihnen.' },
]

function analysiere(t: string) {
  const text = t.trim()
  const art = ARTEN.find((a) => a.woerter.test(text))
  const eilig = /dringend|sofort|asap|eilig|heute noch|umgehend|notfall|so schnell wie möglich/i.test(text)
  const frist = /\bbis\s+(zum\s+)?(\d{1,2}\.\d{1,2}\.?|ende|nächste|kommende)/i.test(text) || /diesen monat|diese woche|nächste woche/i.test(text)
  const mail = text.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/)?.[0]
  const tel = text.match(/(?:\+49|0049|0)[\s\d/()-]{7,18}\d/)?.[0]?.trim()
  const zeilen = text.split(/\n/).map((z) => z.trim()).filter(Boolean)
  const letzte = zeilen[zeilen.length - 1] ?? ''
  const name = zeilen.length > 2 && letzte.length <= 40 && !/[@\d]/.test(letzte) && !/[.!?]$/.test(letzte) ? letzte : undefined
  const dringlichkeit = eilig ? 'hoch' : frist ? 'mittel' : 'normal'
  return { art: art ?? { name: 'Allgemeine Anfrage', antwort: 'vielen Dank für Ihre Nachricht. Ich habe sie erhalten und melde mich werktags innerhalb von 24 Stunden bei Ihnen.' } as Art, dringlichkeit, mail, tel, name }
}

function AnfrageDemo() {
  const [t, setT] = useState(BSP_ANFRAGE)
  const r = useMemo(() => analysiere(t), [t])
  const gruss = r.name ? `Guten Tag ${r.name},` : 'Guten Tag,'
  return (
    <div className="demo-paar">
      <div>
        <label className="demo-label" htmlFor="d-anfrage">Eingehende Nachricht (Beispiel, bitte keine echten Kundendaten eingeben)</label>
        <textarea id="d-anfrage" rows={11} value={t} onChange={(e) => setT(e.target.value)} />
        <button type="button" className="btn btn-line btn-klein" onClick={() => setT(BSP_ANFRAGE)}>Beispiel zurücksetzen</button>
      </div>
      <div className="demo-ergebnis" aria-live="polite">
        <p className="demo-titel">Ergebnis der Sortierung</p>
        {t.trim() ? (
          <>
            <ul className="demo-felder">
              <li><span>Anliegen</span><strong>{r.art.name}</strong></li>
              <li><span>Dringlichkeit</span><strong className={`prio prio-${r.dringlichkeit}`}>{r.dringlichkeit}</strong></li>
              <li><span>Name</span><strong>{r.name ?? 'nicht erkannt'}</strong></li>
              <li><span>E-Mail</span><strong>{r.mail ?? 'nicht erkannt'}</strong></li>
              <li><span>Telefon</span><strong>{r.tel ?? 'nicht erkannt'}</strong></li>
            </ul>
            <p className="demo-titel">Antwortentwurf (zur Freigabe)</p>
            <blockquote className="demo-entwurf">{gruss}<br /><br />{r.art.antwort}<br /><br />Viele Grüße<br />Daniel Lanz</blockquote>
          </>
        ) : <p className="demo-leer">Geben Sie links einen Text ein.</p>}
      </div>
    </div>
  )
}

const betrag = (s?: string) => (s ? s.replace(/\./g, '').replace(',', '.') : '')

function auslesen(t: string) {
  const nr = t.match(/rechnungs?-?\s?(?:nummer|nr\.?)\s*[:.]?\s*([A-Z0-9][A-Z0-9\-/]{2,})/i)?.[1]
  const datum = t.match(/(?:rechnungs)?datum\s*[:.]?\s*(\d{1,2}\.\d{1,2}\.\d{2,4})/i)?.[1] ?? t.match(/\b(\d{1,2}\.\d{1,2}\.\d{4})\b/)?.[1]
  const gesamt = t.match(/(?:gesamt(?:betrag)?|brutto(?:betrag)?|summe|endbetrag|zu zahlen)[^\d\n]{0,20}(\d{1,3}(?:\.\d{3})*,\d{2})/i)?.[1]
  const netto = t.match(/netto(?:betrag)?[^\d\n]{0,20}(\d{1,3}(?:\.\d{3})*,\d{2})/i)?.[1]
  const iban = t.match(/\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){3,7}(?:\s?[A-Z0-9]{1,4})?\b/)?.[0]
  const ust = t.match(/\bDE\d{9}\b/)?.[0]
  const warnung: string[] = []
  if (netto && gesamt && Number(betrag(gesamt)) < Number(betrag(netto))) warnung.push('Gesamtbetrag ist kleiner als der Nettobetrag.')
  return { nr, datum, gesamt, netto, iban, ust, warnung }
}

function RechnungDemo() {
  const [t, setT] = useState(BSP_RECHNUNG)
  const r = useMemo(() => auslesen(t), [t])
  const zeile = (k: string, v?: string) => <li><span>{k}</span>{v ? <strong>{v}</strong> : <strong className="fehlt">nicht gefunden: bitte prüfen</strong>}</li>
  return (
    <div className="demo-paar">
      <div>
        <label className="demo-label" htmlFor="d-rechnung">Rechnungstext (Beispiel mit erfundenen Daten)</label>
        <textarea id="d-rechnung" rows={11} value={t} onChange={(e) => setT(e.target.value)} />
        <button type="button" className="btn btn-line btn-klein" onClick={() => setT(BSP_RECHNUNG)}>Beispiel zurücksetzen</button>
      </div>
      <div className="demo-ergebnis" aria-live="polite">
        <p className="demo-titel">Ausgelesene Felder</p>
        <ul className="demo-felder">
          {zeile('Rechnungsnummer', r.nr)}{zeile('Rechnungsdatum', r.datum)}{zeile('Nettobetrag', r.netto && r.netto + ' €')}
          {zeile('Gesamtbetrag', r.gesamt && r.gesamt + ' €')}{zeile('IBAN', r.iban)}{zeile('USt-IdNr.', r.ust)}
        </ul>
        {r.warnung.map((w) => <p key={w} className="demo-warn">{w}</p>)}
        <p className="demo-hinweis">Unsichere oder fehlende Felder werden markiert und von einem Menschen geprüft, bevor etwas gebucht wird.</p>
      </div>
    </div>
  )
}

const fmt = (n: number) => n.toLocaleString('de-DE', { maximumFractionDigits: 0 })

function RechnerDemo() {
  const [min, setMin] = useState(10)
  const [anz, setAnz] = useState(40)
  const [satz, setSatz] = useState(40)
  const [anteil, setAnteil] = useState(70)
  const std = (min * anz * 52) / 60
  const kosten = std * satz
  const spar = (std * anteil) / 100
  return (
    <div className="demo-paar">
      <div className="demo-regler">
        <label>Minuten pro Vorgang: <strong>{min}</strong><input type="range" min={1} max={60} value={min} onChange={(e) => setMin(+e.target.value)} /></label>
        <label>Vorgänge pro Woche: <strong>{anz}</strong><input type="range" min={1} max={300} value={anz} onChange={(e) => setAnz(+e.target.value)} /></label>
        <label>Stundenkosten in €: <strong>{satz}</strong><input type="range" min={15} max={120} step={5} value={satz} onChange={(e) => setSatz(+e.target.value)} /></label>
        <label>Anteil, der sich automatisieren ließe: <strong>{anteil} %</strong><input type="range" min={10} max={100} step={5} value={anteil} onChange={(e) => setAnteil(+e.target.value)} /></label>
        <p className="demo-hinweis">Alle Werte sind frei wählbare Annahmen, keine Zusagen.</p>
      </div>
      <div className="demo-ergebnis" aria-live="polite">
        <p className="demo-titel">Rechenbeispiel pro Jahr</p>
        <ul className="demo-felder">
          <li><span>Aufwand der Handarbeit</span><strong>{fmt(std)} Stunden</strong></li>
          <li><span>Kosten der Handarbeit</span><strong>{fmt(kosten)} €</strong></li>
          <li><span>Möglicher entlastbarer Anteil</span><strong>{fmt(spar)} Stunden ≈ {fmt((kosten * anteil) / 100)} €</strong></li>
        </ul>
        <p className="demo-hinweis">Dem gegenüber stehen Einrichtung, laufende Kosten und Prüfaufwand. Ob es sich bei Ihnen lohnt, rechnen wir im Erstgespräch mit Ihren echten Zahlen.</p>
      </div>
    </div>
  )
}

const TABS = [
  { id: 'anfrage', icon: 'mail', name: 'Anfragen sortieren', beschreibung: 'So kann ein Ablauf eingehende Nachrichten erkennen, einordnen und einen Entwurf vorbereiten.' },
  { id: 'rechnung', icon: 'dokument', name: 'Rechnung auslesen', beschreibung: 'So lassen sich Felder aus einem Rechnungstext übernehmen, statt sie abzutippen.' },
  { id: 'rechner', icon: 'euro', name: 'Zeitrechner', beschreibung: 'So rechnen Sie grob, was Handarbeit im Jahr kostet.' },
] as const

export default function Demos() {
  const [aktiv, setAktiv] = useState<(typeof TABS)[number]['id']>('anfrage')
  const tab = TABS.find((x) => x.id === aktiv)!
  return (
    <section className="demos" aria-label="Interaktive Beispiele">
      <div className="demo-tabs" role="tablist" aria-label="Beispiel wählen">
        {TABS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={aktiv === x.id} className={aktiv === x.id ? 'aktiv' : ''} onClick={() => setAktiv(x.id)}>
            <Icon name={x.icon} size={18} /> {x.name}
          </button>
        ))}
      </div>
      <p className="demo-beschr">{tab.beschreibung}</p>
      <div role="tabpanel">
        {aktiv === 'anfrage' && <AnfrageDemo />}
        {aktiv === 'rechnung' && <RechnungDemo />}
        {aktiv === 'rechner' && <RechnerDemo />}
      </div>
      <p className="demo-fuss"><Icon name="schloss" size={16} /> Diese Beispiele laufen komplett in Ihrem Browser. Es wird nichts gesendet, gespeichert oder in Cookies abgelegt, beim Neuladen der Seite ist alles weg. Sie nutzen einfache Regeln statt echter KI und zeigen nur das Prinzip; ein echter Ablauf wird auf Ihre Daten und Programme zugeschnitten.</p>
    </section>
  )
}
