import type { Metadata } from 'next'
import Link from 'next/link'
import Icon from '@/components/Icon'
import { SchemaScript, Karte, Kontakt } from '@/components/SeitenAnsicht'
import { seiteFuer, WEBGUARD } from '@/content/seiten'

const s = seiteFuer('/')!

export const metadata: Metadata = {
  title: { absolute: s.title },
  description: s.description,
  alternates: { canonical: '/' },
  openGraph: { title: s.title, description: s.description, url: '/' },
}

const LEISTUNGEN = [
  { path: '/ki-beratung/', icon: 'ki', name: 'KI-Beratung', text: 'Prozess-Check: Wo spart KI in Ihrem Betrieb wirklich Zeit – und wo nicht?' },
  { path: '/prozessautomatisierung/', icon: 'automatik', name: 'Prozessautomatisierung', text: 'Workflows verbinden Ihre Programme und erledigen Wiederkehrendes von allein.' },
  { path: '/dokumente-e-mails-automatisieren/', icon: 'dokument', name: 'E-Mails & Dokumente', text: 'Posteingang ordnen, Rechnungen auslesen, Angebote aus Vorlagen erstellen.' },
  { path: '/ki-assistent-chatbot/', icon: 'chat', name: 'KI-Assistent & Chatbot', text: 'Standardfragen rund um die Uhr beantworten, Anfragen sauber an Sie übergeben.' },
  { path: '/ki-schulung/', icon: 'schule', name: 'KI-Schulung', text: 'Workshop für Ihr Team: sicher und sinnvoll mit KI arbeiten, mit klaren Regeln.' },
  { path: '/ki-datenschutz/', icon: 'schloss', name: 'KI & Datenschutz', text: 'Welche Daten dürfen in KI-Dienste? Sieben Regeln für den Betriebsalltag.' },
]

const BEISPIELE = [
  { titel: 'Neue Anfrage', vor: 'Mail landet im Postfach, wird irgendwann gelesen, von Hand weitergeleitet und abgetippt.', nach: 'Anfrage wird bestätigt, im Kundenverzeichnis angelegt und als Aufgabe an Sie übergeben.' },
  { titel: 'Eingangsrechnung', vor: 'PDF öffnen, Daten abtippen, Datei umbenennen, in den richtigen Ordner schieben.', nach: 'Rechnungsdaten werden ausgelesen und abgelegt, Unsicheres wird zur Prüfung markiert.' },
  { titel: 'Angebot schreiben', vor: 'Jedes Angebot wird neu formuliert, Texte aus alten Dokumenten zusammenkopiert.', nach: 'Aus Ihren Stichpunkten entsteht ein Entwurf nach Ihrer Vorlage. Sie prüfen und senden.' },
]

const VERTRAUEN = ['Erstgespräch am Telefon kostenlos', 'Rückmeldung in 24 h (Mo–Fr)', 'Transparentes Angebot vorab', 'Persönlich vor Ort in Lahr, Offenburg & Ortenau']

export default function Startseite() {
  return (
    <>
      <SchemaScript s={s} />
      <section className="hero">
        <div className="hero-in">
          <div className="hero-text">
            <p className="kicker"><Icon name="region" size={16} /> Lahr · Offenburg · Ortenau</p>
            <h1>KI und Automatisierung <span className="hervor">für Betriebe in der Ortenau</span></h1>
            <p className="hero-lead">
              Anfragen beantworten, Angebote schreiben, Rechnungen ablegen: Ich helfe Unternehmen in Lahr, Offenburg und
              Umgebung, Routinearbeit mit KI und Automatisierung abzugeben – verständlich, datenschutzbewusst und ohne
              Großprojekt.
            </p>
            <div className="hero-cta">
              <a className="btn btn-gross" href="tel:+491742638614"><Icon name="handy" size={18} /> Kostenloses Erstgespräch</a>
              <Link className="btn btn-hell btn-gross" href="/ki-automatisierung/">Leistungen ansehen</Link>
            </div>
          </div>
          <div className="hero-fluss">
            <p className="hero-fluss-titel">Beispiel: Aus einer Anfrage wird ein Ablauf</p>
            <svg viewBox="0 0 360 250" role="img" aria-label="Schema: Eine eingehende Anfrage wird von der KI gelesen und sortiert, danach legt der Workflow einen Kontakt an, sendet eine Bestätigung und erstellt eine Aufgabe für den Inhaber.">
              <rect className="fluss-box" x="10" y="14" width="130" height="48" rx="10" />
              <text className="fluss-text" x="75" y="35" textAnchor="middle">Anfrage</text>
              <text className="fluss-sub" x="75" y="50" textAnchor="middle">E-Mail oder Formular</text>

              <path className="fluss-pfeil" d="M140 38 H178" /><path className="fluss-pfeil" d="M172 32 l6 6 -6 6" />

              <rect className="fluss-ki" x="180" y="8" width="170" height="60" rx="12" />
              <text className="fluss-text" x="265" y="33" textAnchor="middle">KI liest &amp; sortiert</text>
              <text className="fluss-sub" x="265" y="49" textAnchor="middle">Anliegen, Dringlichkeit, Daten</text>

              <path className="fluss-pfeil" d="M265 68 V100" /><path className="fluss-pfeil" d="M259 94 l6 6 6 -6" />

              <rect className="fluss-box" x="180" y="104" width="170" height="40" rx="10" />
              <text className="fluss-text" x="265" y="129" textAnchor="middle">Kontakt wird angelegt</text>

              <path className="fluss-pfeil" d="M180 124 H140" /><path className="fluss-pfeil" d="M146 118 l-6 6 6 6" />
              <rect className="fluss-box" x="10" y="104" width="130" height="40" rx="10" />
              <text className="fluss-text" x="75" y="129" textAnchor="middle">Bestätigung geht raus</text>

              <path className="fluss-pfeil" d="M75 144 V176" /><path className="fluss-pfeil" d="M69 170 l6 6 6 -6" />
              <rect className="fluss-box" x="10" y="180" width="340" height="50" rx="12" />
              <text className="fluss-text" x="180" y="202" textAnchor="middle">Aufgabe für Sie – mit allen Angaben</text>
              <text className="fluss-sub" x="180" y="218" textAnchor="middle">Sie entscheiden und geben frei</text>
            </svg>
            <p className="hero-fluss-hinweis">Vereinfachte Darstellung. Jeder Ablauf wird auf Ihren Betrieb zugeschnitten.</p>
          </div>
        </div>
        <ul className="vertrauen">
          {VERTRAUEN.map((v) => <li key={v}><Icon name="check" size={18} />{v}</li>)}
        </ul>
      </section>

      <section className="block">
        <div className="block-in antwort-start">
          <div className="antwort">
            <h2 className="antwort-frage" style={{ margin: '0 0 6px', fontSize: '1.08rem' }}>Wer bietet KI-Beratung und Automatisierung in der Ortenau an?</h2>
            <p>
              Technik-Lanz von Daniel Lanz (Vogelbeerweg 5, 77656 Offenburg) berät Unternehmen in Lahr, Offenburg und im gesamten
              Ortenaukreis zu KI und Automatisierung: Prozess-Check, automatisierte Abläufe, E-Mail- und Dokumentenverarbeitung,
              KI-Assistenten und Schulungen. Das erste Gespräch am Telefon (10–15 Minuten) ist kostenlos, eine Rückmeldung kommt
              werktags innerhalb von 24 Stunden.
            </p>
          </div>
        </div>
      </section>

      <section className="block block-hell">
        <div className="block-in">
          <h2 className="block-titel">Was ich für Ihren Betrieb tun kann</h2>
          <div className="leistungen">
            {LEISTUNGEN.map((l) => (
              <Link key={l.path} href={l.path} className="karte">
                <span className="badge"><Icon name={l.icon} size={20} /></span>
                <strong>{l.name}</strong>
                <span>{l.text}</span>
              </Link>
            ))}
          </div>
          <p className="mehr"><Link href="/ki-automatisierung/">Alle Leistungen im Überblick <Icon name="pfeil" size={16} /></Link></p>
        </div>
      </section>

      <section className="block">
        <div className="block-in">
          <h2 className="block-titel">In vier Schritten zur entlasteten Büroarbeit</h2>
          <ol className="schritte vier">
            <li><span className="nr">1</span><strong>Erstgespräch</strong><p>Kostenlos am Telefon: Was kostet Sie aktuell am meisten Zeit?</p></li>
            <li><span className="nr">2</span><strong>Prozess-Check</strong><p>Ich bewerte Abläufe nach Aufwand, Nutzen, Risiko und Datenschutz.</p></li>
            <li><span className="nr">3</span><strong>Kleiner Pilot</strong><p>Ein Ablauf wird umgesetzt. Sie sehen früh, ob es funktioniert.</p></li>
            <li><span className="nr">4</span><strong>Betrieb &amp; Pflege</strong><p>Einweisung für Ihr Team, danach Unterstützung bei Änderungen.</p></li>
          </ol>
        </div>
      </section>

      <section className="block block-hell">
        <div className="block-in">
          <h2 className="block-titel">So kann Automatisierung im Alltag aussehen</h2>
          <div className="vorher-nachher">
            {BEISPIELE.map((b) => (
              <div key={b.titel} className="vn">
                <h3>{b.titel}</h3>
                <p className="vor"><span className="tag">Vorher</span>{b.vor}</p>
                <p className="nach"><span className="tag">Nachher</span>{b.nach}</p>
              </div>
            ))}
          </div>
          <p className="mehr"><Link href="/ki-automatisierung-beispiele/">12 Beispiele für kleine Betriebe <Icon name="pfeil" size={16} /></Link></p>
        </div>
      </section>

      <section className="block">
        <div className="block-in">
          <h2 className="block-titel">Warum Technik-Lanz?</h2>
          <div className="gruende">
            <div className="grund">
              <span className="badge"><Icon name="werkzeug" size={22} /></span>
              <strong>Aus der IT-Praxis</strong>
              <p>Als IT-Dienstleister kenne ich die Technik hinter dem Büroalltag: Netzwerk, Zugänge, Datensicherung. Das macht Automatisierung stabil statt fragil.</p>
            </div>
            <div className="grund">
              <span className="badge"><Icon name="schloss" size={22} /></span>
              <strong>Datenschutz mitgedacht</strong>
              <p>Keine Kundendaten in Gratis-Tools. Bei sensiblen Daten bevorzuge ich Lösungen in der EU oder auf eigenen Servern. Grundlagen erkläre ich verständlich.</p>
            </div>
            <div className="grund">
              <span className="badge"><Icon name="person" size={22} /></span>
              <strong>Ein Mensch, kein Callcenter</strong>
              <p>Daniel Lanz, Vogelbeerweg 5, Offenburg, mit Telefonnummer. Ehrlich auch dann, wenn KI bei Ihnen nichts bringt.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="block band">
        <div className="block-in band-in">
          <div>
            <p className="kicker kicker-hell"><Icon name="region" size={16} /> Region Ortenau</p>
            <h2>Persönlich vor Ort: Lahr, Offenburg und die Ortenau</h2>
            <p>Gespräche, Prozess-Checks und Workshops bei Ihnen im Betrieb oder per Videocall. Mein Sitz ist Offenburg, von dort bin ich schnell in Lahr und im übrigen Ortenaukreis.</p>
            <div className="orte">
              <Link href="/ki-automatisierung-lahr/">Lahr</Link>
              <Link href="/ki-automatisierung-offenburg/">Offenburg</Link>
              <Link href="/ki-automatisierung-ortenau/" className="orte-alle">Ganze Ortenau <Icon name="pfeil" size={16} /></Link>
            </div>
          </div>
          <svg className="band-grafik" viewBox="0 0 200 160" aria-hidden="true">
            <path d="M20 140 C50 120 40 80 70 60 S120 20 150 30 S190 70 180 110 S120 150 80 145 Z" fill="rgba(255,255,255,.06)" stroke="rgba(255,176,32,.55)" strokeWidth="2" />
            <path d="M95 70 L112 118 M95 70 L82 40" stroke="rgba(255,176,32,.6)" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
            <circle cx="95" cy="70" r="6" fill="#ffb020" /><circle cx="112" cy="118" r="5" fill="#fff" /><circle cx="82" cy="40" r="4" fill="#fff" />
            <text x="105" y="66" fill="#fff" fontSize="11">Offenburg</text><text x="122" y="122" fill="#fff" fontSize="11">Lahr</text><text x="90" y="37" fill="#fff" fontSize="11">Oberkirch</text>
          </svg>
        </div>
      </section>

      <section className="block block-hell">
        <div className="block-in">
          <h2 className="block-titel">Für wen ich arbeite</h2>
          <div className="karten">
            <Karte path="/ki-fuer-handwerksbetriebe/" />
            <Karte path="/ki-fuer-buero-und-dienstleister/" />
            <Karte path="/ki-automatisierung-kosten/" />
          </div>
        </div>
      </section>

      <section className="block">
        <div className="block-in schmal">
          <h2 className="block-titel">Häufige Fragen</h2>
          <section className="faq">
            {s.faq!.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </section>
          <p className="mehr"><Link href="/faq/">Alle Fragen und Antworten <Icon name="pfeil" size={16} /></Link></p>
          <Kontakt variante="ki" />
        </div>
      </section>

      <section className="block block-hell">
        <div className="block-in it-band">
          <div>
            <h2 style={{ marginTop: 0 }}>Weiterhin da: Internet &amp; Handy vergleichen, IT-Hilfe</h2>
            <p>Auf dieser Seite finden Sie wie gewohnt Ratgeber und Tarifvergleiche zu Glasfaser, DSL und Handytarifen. Dazu gibt es weiterhin IT-Hilfe vor Ort in Offenburg: PC, WLAN und Router. Die Vergleiche finanzieren sich über das Partnerprogramm von CHECK24 (<Link href="/werbehinweis/">Werbehinweis</Link>).</p>
            <Link className="btn" href="/internet-handy/">Internet &amp; Handy vergleichen <Icon name="pfeil" size={18} /></Link>
          </div>
          <ul className="it-liste">
            <li><span className="badge"><Icon name="glasfaser" size={20} /></span><Link href="/ratgeber/glasfaser/">Glasfaser verstehen und vergleichen</Link></li>
            <li><span className="badge"><Icon name="handy" size={20} /></span><Link href="/ratgeber/mobilfunk/">Handytarif finden</Link></li>
            <li><span className="badge"><Icon name="monitor" size={20} /></span><Link href="/it-hilfe/">IT-Hilfe: PC, WLAN, Router</Link></li>
            <li><span className="badge"><Icon name="strom" size={20} /></span><a href={`${WEBGUARD}/`}>Strom, Gas &amp; Reise bei WebGuard Pro ↗</a></li>
          </ul>
        </div>
      </section>
    </>
  )
}
