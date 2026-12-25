import type { Metadata } from 'next'
import Link from 'next/link'
import Icon from '@/components/Icon'
import Anfrage from '@/components/Anfrage'
import { SchemaScript, Karte } from '@/components/SeitenAnsicht'
import { seiteFuer, WEBGUARD, kurzBeschreibung, OG_BILD } from '@/content/seiten'

const s = seiteFuer('/')!

export const metadata: Metadata = {
  title: { absolute: s.title },
  description: kurzBeschreibung(s.description),
  alternates: { canonical: '/' },
  openGraph: { title: s.title, description: kurzBeschreibung(s.description), url: '/', siteName: 'Technik-Lanz', locale: 'de_DE', images: [OG_BILD], type: 'website' },
  twitter: { card: 'summary_large_image', title: s.title, description: kurzBeschreibung(s.description), images: [OG_BILD.url] },
}

const LEISTUNGEN = [
  { path: '/ki-automatisierung/', icon: 'ki', name: 'KI-Automatisierung', text: 'KI-Assistenten und Workflows übernehmen Routine: Anfragen sortieren, Dokumente auslesen, Antworten vorbereiten.', nutzen: 'Mehr Zeit für Kunden und Aufträge' },
  { path: '/softwareentwicklung/', icon: 'monitor', name: 'Individuelle Software', text: 'Maßgeschneiderte Anwendungen mit Python und Django, die zu Ihren Abläufen passen statt umgekehrt.', nutzen: 'Keine Umwege durch Standardsoftware' },
  { path: '/webentwicklung/', icon: 'dokument', name: 'Webentwicklung', text: 'Websites und Webanwendungen mit React: schnell, barrierearm und suchmaschinenfreundlich.', nutzen: 'Ein Auftritt, der Anfragen bringt' },
  { path: '/schnittstellen-api-integration/', icon: 'automatik', name: 'Schnittstellen & API', text: 'Ihre Programme sprechen miteinander: Daten fließen automatisch statt per Copy-and-paste.', nutzen: 'Keine doppelte Datenpflege' },
  { path: '/prozessautomatisierung/', icon: 'liste', name: 'Digitale Prozessoptimierung', text: 'Abläufe prüfen, vereinfachen und dort automatisieren, wo es sich wirklich rechnet.', nutzen: 'Weniger Handarbeit, weniger Fehler' },
  { path: '/ki-beratung/', icon: 'info', name: 'Technische Beratung', text: 'Ehrliche Einschätzung, welche Technik zu Ihrem Vorhaben passt – bevor Sie Geld ausgeben.', nutzen: 'Klare Entscheidungsgrundlage' },
]

const FLUSS = [
  { icon: 'mail', t: 'Anfrage geht ein', d: 'Per E-Mail oder Formular, mit Anhängen' },
  { icon: 'ki', t: 'KI analysiert', d: 'Anliegen, Dringlichkeit, Eckdaten' },
  { icon: 'dokument', t: 'Daten werden verarbeitet', d: 'Prüfen, ergänzen, Auffälliges markieren' },
  { icon: 'person', t: 'CRM wird aktualisiert', d: 'Kontakt und Vorgang angelegt' },
  { icon: 'chat', t: 'Antwort vorbereitet', d: 'Entwurf liegt zur Freigabe bereit' },
]

const PROJEKTE = [
  { art: 'Verwaltung', name: 'Verwaltungssoftware für eine Gemeinde', text: 'Webanwendung für Mitglieder, Gruppen, Aufgaben und Termine mit Rollen und Rechten sowie Auswertungen.', tech: ['Python', 'Django', 'React', 'PostgreSQL'], nutzen: 'Daten an einer Stelle statt in vielen Listen.' },
  { art: 'Live-Anwendung', name: 'Browserbasierte Präsentationssoftware für Veranstaltungen', text: 'Texte und Lieder werden live auf Beamer und Bildschirme gebracht, bedient vom Smartphone oder Laptop.', tech: ['Node.js', 'React', 'SQLite'], nutzen: 'Kein Spezialprogramm, jeder Raum steuerbar.' },
  { art: 'Website + CMS', name: 'Website mit eigenem Redaktionssystem', text: 'Auftritt mit Kontaktformular und Redaktionsbereich für mehrere Personen, inklusive Änderungsprotokoll.', tech: ['React', 'Django', 'SMTP'], nutzen: 'Das Team pflegt Inhalte selbst und nachvollziehbar.' },
]

const VERTRAUEN = [
  { icon: 'person', t: 'Persönlich statt Agentur', d: 'Sie sprechen direkt mit mir, von der ersten Frage bis zur Übergabe.' },
  { icon: 'werkzeug', t: 'Individuell statt Standard', d: 'Lösungen nach Maß – und ehrlich der Hinweis, wenn Standardsoftware reicht.' },
  { icon: 'chat', t: 'Direkte Kommunikation', d: 'Kurze Wege, verständliche Sprache, Rückmeldung werktags innerhalb von 24 Stunden.' },
  { icon: 'automatik', t: 'Moderne Technologien', d: 'Python, Django, React und KI-Schnittstellen – verbreitet, gepflegt und austauschbar.' },
  { icon: 'schild', t: 'Wartbar und nachhaltig', d: 'Lesbarer Code, Dokumentation und Zugang zum Quellcode, damit Sie unabhängig bleiben.' },
  { icon: 'liste', t: 'Transparente Abläufe', d: 'Angebot vorab, kleine Etappen, früh sichtbare Ergebnisse. Sie behalten die Kontrolle.' },
]

const PROZESS = [
  { t: 'Erstgespräch', d: 'Kostenlos am Telefon: Ziel, Ausgangslage und Rahmen.' },
  { t: 'Analyse & Konzeption', d: 'Anforderungen klären, Lösung skizzieren, Angebot erstellen.' },
  { t: 'Entwicklung', d: 'Umsetzung in Etappen mit früh lauffähigen Zwischenständen.' },
  { t: 'Testing & Optimierung', d: 'Prüfen mit echten Daten, Feinschliff und Korrekturen.' },
  { t: 'Übergabe & Betreuung', d: 'Einweisung, Dokumentation und auf Wunsch laufende Pflege.' },
]

const VERTRAUENSLEISTE = ['Erstgespräch kostenlos', 'Rückmeldung in 24 h (Mo–Fr)', 'Angebot vorab, nach Aufwand oder Festpreis', 'Persönlich vor Ort in Lahr, Offenburg & Ortenau']

export default function Startseite() {
  return (
    <main id="start">
      <SchemaScript s={s} />

      <section className="hero hero-premium">
        <div className="hero-in">
          <div className="hero-text">
            <p className="kicker"><Icon name="region" size={16} /> Lahr · Offenburg · Ortenau</p>
            <h1>Individuelle Software. Intelligente Automatisierung. <span className="hervor">Mehr Möglichkeiten.</span></h1>
            <p className="hero-lead">
              Technik-Lanz ist Ihr unabhängiger Entwicklungspartner: Ich baue maßgeschneiderte Software und Webanwendungen und
              nehme Ihrem Betrieb mit KI-Automatisierung Routinearbeit ab – verständlich, wartbar und datenschutzbewusst.
            </p>
            <div className="hero-cta">
              <a className="btn btn-gross" href="#anfrage">Projekt besprechen <Icon name="pfeil" size={18} /></a>
              <a className="btn btn-glas btn-gross" href="#leistungen">Leistungen entdecken</a>
            </div>
          </div>
          <div className="hero-karte reveal" aria-hidden="false">
            <svg viewBox="0 0 480 420" role="img" aria-label="Schema: Ein KI-Agent im Zentrum ist mit Anfragen, Dokumenten, CRM, Datenbank, Webanwendung und Schnittstellen verbunden. Daten fließen zwischen den Systemen.">
              <defs>
                <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#22d3ee" /><stop offset="1" stopColor="#4f8cff" /></linearGradient>
                <radialGradient id="hglow"><stop offset="0" stopColor="#22d3ee" stopOpacity=".35" /><stop offset="1" stopColor="#22d3ee" stopOpacity="0" /></radialGradient>
              </defs>
              <circle cx="240" cy="210" r="150" fill="url(#hglow)" />
              <g className="sk-linien" fill="none" strokeWidth="1.6">
                <path d="M240 210 L90 70" /><path d="M240 210 L390 70" /><path d="M240 210 L70 215" /><path d="M240 210 L410 215" /><path d="M240 210 L100 355" /><path d="M240 210 L380 355" />
              </g>
              <g className="sk-fluss" fill="none" strokeWidth="2.4" strokeLinecap="round">
                <path d="M90 70 L240 210" /><path d="M240 210 L390 70" /><path d="M70 215 L240 210" /><path d="M240 210 L410 215" /><path d="M100 355 L240 210" /><path d="M240 210 L380 355" />
              </g>
              <g className="sk-knoten">
                <rect x="40" y="46" width="100" height="48" rx="12" /><text x="90" y="75" textAnchor="middle">Anfragen</text>
                <rect x="340" y="46" width="100" height="48" rx="12" /><text x="390" y="75" textAnchor="middle">CRM</text>
                <rect x="14" y="191" width="112" height="48" rx="12" /><text x="70" y="220" textAnchor="middle">Dokumente</text>
                <rect x="354" y="191" width="112" height="48" rx="12" /><text x="410" y="220" textAnchor="middle">Datenbank</text>
                <rect x="40" y="331" width="120" height="48" rx="12" /><text x="100" y="360" textAnchor="middle">Web-App</text>
                <rect x="320" y="331" width="120" height="48" rx="12" /><text x="380" y="360" textAnchor="middle">Schnittstellen</text>
              </g>
              <g className="sk-kern">
                <path d="M240 150 L292 180 V240 L240 270 L188 240 V180 Z" fill="#0b1424" stroke="url(#hg)" strokeWidth="3" strokeLinejoin="round" />
                <path className="sk-stern" d="M240 177l8 20 20 8-20 8-8 20-8-20-20-8 20-8z" fill="url(#hg)" />
                <text x="240" y="300" textAnchor="middle" className="sk-label">KI-Agent</text>
              </g>
            </svg>
            <p className="hero-karte-hinweis">Vereinfachte Darstellung: Der Agent verbindet Ihre Systeme. Menschen geben frei, was zählt.</p>
          </div>
        </div>
        <ul className="vertrauen">
          {VERTRAUENSLEISTE.map((v) => <li key={v}><Icon name="check" size={18} />{v}</li>)}
        </ul>
      </section>

      <section className="block">
        <div className="block-in antwort-start reveal">
          <div className="antwort">
            <h2 className="antwort-frage" style={{ margin: '0 0 6px', fontSize: '1.08rem' }}>Wer ist Technik-Lanz und was wird angeboten?</h2>
            <p>
              Technik-Lanz von Daniel Lanz (Kaiserstuhlblick 3, 77933 Lahr) ist ein unabhängiger Entwicklungspartner für individuelle
              Softwareentwicklung, Webanwendungen (Python, Django, React) und KI-Automatisierung. Kunden sind kleine und mittlere
              Unternehmen in Lahr, Offenburg und im gesamten Ortenaukreis: maßgeschneiderte Software, Prozess-Check, automatisierte
              Abläufe, E-Mail- und Dokumentenverarbeitung, KI-Assistenten und Schulungen. Das erste Gespräch am Telefon (10–15 Minuten)
              ist kostenlos, eine Rückmeldung kommt werktags innerhalb von 24 Stunden.
            </p>
          </div>
        </div>
      </section>

      <section className="block block-hell" id="leistungen">
        <div className="block-in">
          <p className="sek-kicker">Leistungen</p>
          <h2 className="block-titel">Was ich für Ihr Unternehmen entwickle</h2>
          <div className="leistungen">
            {LEISTUNGEN.map((l) => (
              <Link key={l.path} href={l.path} className="karte karte-premium reveal">
                <span className="badge"><Icon name={l.icon} size={22} /></span>
                <strong>{l.name}</strong>
                <span>{l.text}</span>
                <span className="nutzen"><Icon name="check" size={16} />{l.nutzen}</span>
                <span className="mehr-link">Mehr erfahren <Icon name="pfeil" size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="block ki-sektion" id="ki">
        <div className="block-in">
          <div className="ki-kopf reveal">
            <p className="sek-kicker sek-kicker-hell">KI-Automatisierung</p>
            <h2>Aus einer Anfrage wird ein Ablauf – ohne Handarbeit dazwischen</h2>
            <p>Ein KI-Agent liest, ordnet ein und bereitet vor. Ihre Systeme werden verbunden, Daten übernommen, und Sie geben frei, was zählt. So sieht ein typischer Ablauf aus:</p>
          </div>
          <ol className="fluss5">
            {FLUSS.map((f, i) => (
              <li key={f.t} className="reveal" style={{ ['--i' as string]: i }}>
                <span className="fluss5-icon"><Icon name={f.icon} size={24} /></span>
                <span className="fluss5-nr">{String(i + 1).padStart(2, '0')}</span>
                <strong>{f.t}</strong>
                <span>{f.d}</span>
              </li>
            ))}
          </ol>
          <div className="ki-beispiele reveal">
            <p>Anwendungsbeispiele:</p>
            <ul>
              <li><Link href="/dokumente-e-mails-automatisieren/">Rechnungen automatisch auslesen und ablegen</Link></li>
              <li><Link href="/ki-assistent-chatbot/">Kundenfragen rund um die Uhr vorbeantworten</Link></li>
              <li><Link href="/prozessautomatisierung/">Programme verbinden, Aufgaben anstoßen, erinnern</Link></li>
              <li><Link href="/ki-agenten-mittelstand/">KI-Agenten im Mittelstand: Chancen und Grenzen</Link></li>
            </ul>
            <p className="ki-cta"><Link className="btn" href="/ki-automatisierung/">Mehr zu KI-Automatisierung <Icon name="pfeil" size={18} /></Link>
              <Link className="btn btn-glas" href="/ki-automatisierung-beispiele/">12 Praxisbeispiele</Link>
              <Link className="btn btn-glas" href="/beispiele-ausprobieren/">Selbst ausprobieren</Link></p>
          </div>
        </div>
      </section>

      <section className="block" id="projekte">
        <div className="block-in">
          <p className="sek-kicker">Projekte</p>
          <h2 className="block-titel">Aus der Praxis</h2>
          <p className="block-lead">Eine Auswahl umgesetzter Projekte, bewusst ohne Namen und Details, weil sie teilweise privat sind.</p>
          <div className="projekte">
            {PROJEKTE.map((p, i) => (
              <article key={p.name} className="projekt reveal">
                <div className={`projekt-mock m${i}`} aria-hidden="true"><span /><span /><span /><i /><i /><i /></div>
                <p className="projekt-art">{p.art}</p>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                <p className="projekt-nutzen"><Icon name="check" size={16} />{p.nutzen}</p>
              </article>
            ))}
          </div>
          <p className="mehr"><Link href="/projekte/">Alle Projekte ansehen <Icon name="pfeil" size={16} /></Link></p>
        </div>
      </section>

      <section className="block block-hell">
        <div className="block-in">
          <p className="sek-kicker">Zusammenarbeit</p>
          <h2 className="block-titel">Warum Technik-Lanz?</h2>
          <div className="vertrauen-raster">
            {VERTRAUEN.map((v) => (
              <div key={v.t} className="grund reveal">
                <span className="badge"><Icon name={v.icon} size={22} /></span>
                <strong>{v.t}</strong>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="block-in">
          <p className="sek-kicker">Ablauf</p>
          <h2 className="block-titel">In fünf Schritten zur fertigen Lösung</h2>
          <ol className="zeitleiste">
            {PROZESS.map((p, i) => (
              <li key={p.t} className="reveal" style={{ ['--i' as string]: i }}>
                <span className="zl-nr">{String(i + 1).padStart(2, '0')}</span>
                <strong>{p.t}</strong>
                <p>{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="block band">
        <div className="block-in band-in">
          <div>
            <p className="kicker kicker-hell"><Icon name="region" size={16} /> Region Ortenau</p>
            <h2>Persönlich vor Ort: Lahr, Offenburg und die Ortenau</h2>
            <p>Gespräche, Prozess-Checks und Workshops bei Ihnen im Betrieb oder per Videocall. Mein Sitz ist Lahr, von dort komme ich zu Ihnen nach Offenburg und in den übrigen Ortenaukreis. Entwicklung und Abstimmung laufen größtenteils remote, deshalb arbeite ich auch für Auftraggeber außerhalb der Region.</p>
            <div className="orte">
              <Link href="/ki-automatisierung-lahr/">Lahr</Link>
              <Link href="/ki-automatisierung-offenburg/">Offenburg</Link>
              <Link href="/ki-automatisierung-friesenheim/">Friesenheim</Link>
              <Link href="/ki-automatisierung-ettenheim/">Ettenheim</Link>
              <Link href="/ki-automatisierung-kehl/">Kehl</Link>
              <Link href="/ki-automatisierung-gengenbach/">Gengenbach</Link>
              <Link href="/ki-automatisierung-oberkirch/">Oberkirch</Link>
              <Link href="/ki-automatisierung-achern/">Achern</Link>
              <Link href="/ki-automatisierung-ortenau/" className="orte-alle">Ganze Ortenau <Icon name="pfeil" size={16} /></Link>
            </div>
          </div>
          <svg className="band-grafik" viewBox="0 0 200 160" aria-hidden="true">
            <path d="M20 140 C50 120 40 80 70 60 S120 20 150 30 S190 70 180 110 S120 150 80 145 Z" fill="rgba(255,255,255,.06)" stroke="rgba(34,211,238,.6)" strokeWidth="2" />
            <path d="M95 70 L112 118 M95 70 L82 40" stroke="rgba(34,211,238,.6)" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
            <circle cx="95" cy="70" r="6" fill="#ffb020" /><circle cx="112" cy="118" r="5" fill="#fff" /><circle cx="82" cy="40" r="4" fill="#fff" />
            <text x="105" y="66" fill="#fff" fontSize="11">Offenburg</text><text x="122" y="122" fill="#fff" fontSize="11">Lahr</text><text x="90" y="37" fill="#fff" fontSize="11">Oberkirch</text>
          </svg>
        </div>
      </section>

      <section className="block block-hell">
        <div className="block-in">
          <h2 className="block-titel">Fachwissen zum Nachlesen</h2>
          <div className="karten">
            <Karte path="/individuelle-software-oder-standardsoftware/" />
            <Karte path="/softwareentwicklung-kosten/" />
            <Karte path="/ki-agenten-mittelstand/" />
            <Karte path="/python-django-unternehmenssoftware/" />
            <Karte path="/ki-fuer-handwerksbetriebe/" />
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
        </div>
      </section>

      <section className="block anfrage-sektion" id="anfrage">
        <div className="block-in anfrage-in">
          <div className="anfrage-text reveal">
            <p className="sek-kicker sek-kicker-hell">Kontakt</p>
            <h2>Lassen Sie uns Ihr Projekt besprechen.</h2>
            <p>Beschreiben Sie kurz, worum es geht. Ich melde mich werktags innerhalb von 24 Stunden – mit einer ehrlichen Einschätzung, auch wenn die Antwort lautet, dass sich das Vorhaben nicht lohnt.</p>
            <ul className="haken haken-hell">
              <li><Icon name="check" size={18} />Erstgespräch kostenlos und unverbindlich</li>
              <li><Icon name="check" size={18} />Angebot vorab, nach Aufwand oder als Festpreis</li>
              <li><Icon name="check" size={18} />Ihre Angaben werden vertraulich behandelt</li>
            </ul>
            <p className="anfrage-direkt">Lieber direkt sprechen?<br /><a href="tel:+491742638614">0174 263 8614</a> · <a href="mailto:info@technik-lanz.de">info@technik-lanz.de</a></p>
          </div>
          <div className="anfrage-karte reveal"><Anfrage /></div>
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
    </main>
  )
}
