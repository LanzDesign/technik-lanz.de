import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import Navigation from '@/components/Navigation'
import ThemeToggle, { THEMA_SKRIPT } from '@/components/ThemeToggle'
import Icon from '@/components/Icon'
import Reveal from '@/components/Reveal'
import { BETRIEB, WEBGUARD } from '@/content/seiten'
import './globals.css'

// Schriften werden beim Build geladen und lokal ausgeliefert (keine Verbindung zu Google beim Besuch).
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap', weight: ['600', '700', '800'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://technik-lanz.de'),
  applicationName: 'Technik-Lanz',
  authors: [{ name: 'Daniel Lanz' }],
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  openGraph: { siteName: 'Technik-Lanz', locale: 'de_DE', type: 'website', images: ['/logo.png'] },
  twitter: { card: 'summary', images: ['/logo.png'] },
  // Regionale Signale (wie bei huels-bodenbelaege.de)
  other: { 'geo.region': 'DE-BW', 'geo.placename': 'Lahr', 'geo.position': '48.3494;7.8855', ICBM: '48.3494, 7.8855' },
}
export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#ffffff' }, { media: '(prefers-color-scheme: dark)', color: '#0d0f12' }],
}

const Marke = ({ hell = false }: { hell?: boolean }) => (
  <Link href="/" className={`marke ${hell ? 'marke-hell' : ''}`}>
    <svg className="marke-logo" viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#0d0f12" /><rect x=".75" y=".75" width="62.5" height="62.5" rx="14.3" fill="none" stroke="#343a44" strokeWidth="1.5" />
      <path d="M32 10L51 21V43L32 54L13 43V21Z" fill="none" stroke="#ffb020" strokeWidth="2.6" strokeLinejoin="round" />
      <g fill="#ffb020"><circle cx="32" cy="10" r="3.6" /><circle cx="51" cy="43" r="3.6" /><circle cx="13" cy="43" r="3.6" /></g>
      <g fill="#0d0f12" stroke="#ffb020" strokeWidth="2.2"><circle cx="51" cy="21" r="2.8" /><circle cx="32" cy="54" r="2.8" /><circle cx="13" cy="21" r="2.8" /></g>
      <path d="M32 20l3.4 8.6L44 32l-8.6 3.4L32 44l-3.4-8.6L20 32l8.6-3.4z" fill="#fff" />
    </svg>
    <span><b>Technik-Lanz</b><small>KI, Automatisierung &amp; IT aus der Ortenau</small></span>
  </Link>
)

// LocalBusiness mit Angaben aus dem Impressum (NAP)
const ORTE = ['Offenburg', 'Lahr', 'Kehl', 'Achern', 'Oberkirch', 'Gengenbach', 'Ettenheim', 'Appenweier', 'Willstätt', 'Schutterwald', 'Neuried', 'Friesenheim', 'Hohberg', 'Kippenheim', 'Mahlberg', 'Schwanau', 'Seelbach', 'Haslach im Kinzigtal']
const LOCAL_BUSINESS = {
  '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': 'https://technik-lanz.de/#betrieb',
  name: 'Technik-Lanz', alternateName: ['Technik-Lanz – Softwareentwicklung & KI-Automatisierung', 'Technik-Lanz – KI & Automatisierung Ortenau', 'Technik-Lanz – IT-Hilfe Offenburg'], url: 'https://technik-lanz.de/',
  description: 'Unabhängiger Entwicklungspartner für individuelle Softwareentwicklung, Webanwendungen (Python, Django, React) und KI-Automatisierung für Unternehmen in Lahr, Offenburg und der Ortenau: Prozess-Check, Workflows, E-Mail- und Dokumentenautomatisierung, KI-Assistenten, Schulungen. Dazu IT-Hilfe vor Ort sowie Ratgeber und Vergleiche für Internet und Handytarife.',
  image: 'https://technik-lanz.de/logo.png', logo: 'https://technik-lanz.de/logo.png',
  telephone: '+49-174-263-8614', email: BETRIEB.email,
  founder: { '@type': 'Person', name: BETRIEB.inhaber, jobTitle: 'Inhaber und Softwareentwickler', url: 'https://technik-lanz.de/ueber-uns/' },
  address: { '@type': 'PostalAddress', streetAddress: BETRIEB.strasse, postalCode: BETRIEB.plz, addressLocality: BETRIEB.ort, addressRegion: 'Baden-Württemberg', addressCountry: 'DE' },
  geo: { '@type': 'GeoCoordinates', latitude: 48.3494, longitude: 7.8855 },
  areaServed: [...ORTE.map((n) => ({ '@type': 'City', name: n })), { '@type': 'AdministrativeArea', name: 'Ortenaukreis' }],
  knowsAbout: ['Individuelle Softwareentwicklung', 'Webanwendungen', 'Python', 'Django', 'React', 'KI-Agenten', 'KI-Beratung', 'Prozessautomatisierung', 'Workflow-Automatisierung', 'KI-Schulung', 'Datenschutz bei KI', 'WLAN einrichten', 'Mesh-WLAN', 'Router einrichten', 'Glasfaser', 'DSL', 'PC-Hilfe', 'Windows', 'Datensicherung', 'Drucker einrichten', 'Smartphone einrichten'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'KI, Automatisierung und IT-Hilfe',
    itemListElement: [
      ['Individuelle Softwareentwicklung', '/softwareentwicklung/'], ['KI-Beratung', '/ki-beratung/'], ['Prozessautomatisierung', '/prozessautomatisierung/'], ['E-Mails und Dokumente automatisieren', '/dokumente-e-mails-automatisieren/'],
      ['KI-Assistent und Chatbot', '/ki-assistent-chatbot/'], ['KI-Schulung', '/ki-schulung/'],
      ['PC-Hilfe', '/it-hilfe/pc-hilfe-offenburg/'], ['WLAN einrichten', '/it-hilfe/wlan-einrichten-offenburg/'],
      ['Router einrichten', '/it-hilfe/router-einrichten-offenburg/'], ['Kostenlose telefonische Ersteinschätzung', '/kontakt/'],
    ].map(([n, u]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, url: 'https://technik-lanz.de' + u } })),
  },
  contactPoint: { '@type': 'ContactPoint', telephone: '+49-174-263-8614', email: BETRIEB.email, contactType: 'customer service', availableLanguage: ['de'], areaServed: 'DE' },
  sameAs: ['https://github.com/LanzDesign', 'https://facebook.com/techniklanz', 'https://instagram.com/technik.lanz', 'https://youtube.com/@techniklanz'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEMA_SKRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS) }} />
      </head>
      <body>
        <a className="skip" href="#inhalt">Zum Inhalt springen</a>
        <header className="top">
          <div className="top-in">
            <Marke />
            <Navigation />
            <span className="top-thema"><ThemeToggle /></span>
          </div>
        </header>
        <div id="inhalt">{children}</div>
        <Reveal />

        <footer className="fuss">
          <section className="vers" aria-label="Bibelvers">
            <div className="vers-in">
              <Icon name="herz" size={28} />
              <blockquote>„Also hat Gott die Welt geliebt, daß er seinen eingeborenen Sohn gab, auf daß alle, die an ihn glauben, nicht verloren werden, sondern das ewige Leben haben.“</blockquote>
              <cite>Johannes 3,16 · Lutherbibel 1912</cite>
              <div><span className="liebt">Jesus liebt dich.</span></div>
            </div>
          </section>
          <div className="fuss-in">
            <div className="fuss-marke">
              <Marke hell />
              <p>{BETRIEB.inhaber} · {BETRIEB.strasse} · {BETRIEB.plzOrt}<br />
                <a href="tel:+491742638614">{BETRIEB.telefon}</a> · <a href={`mailto:${BETRIEB.email}`}>{BETRIEB.email}</a></p>
              <ThemeToggle />
            </div>
            <div>
              <p className="fuss-titel">Software, KI &amp; Automatisierung</p>
              <ul>
                <li><Link href="/softwareentwicklung/">Softwareentwicklung</Link></li><li><Link href="/beispiele-ausprobieren/">Beispiele ausprobieren</Link></li><li><Link href="/ki-agenten-mittelstand/">KI-Agenten</Link></li>
                <li><Link href="/ki-beratung/">KI-Beratung</Link></li><li><Link href="/prozessautomatisierung/">Prozessautomatisierung</Link></li>
                <li><Link href="/dokumente-e-mails-automatisieren/">E-Mails &amp; Dokumente</Link></li><li><Link href="/ki-assistent-chatbot/">KI-Assistent &amp; Chatbot</Link></li>
                <li><Link href="/ki-schulung/">KI-Schulung</Link></li><li><Link href="/ki-datenschutz/">KI &amp; Datenschutz</Link></li>
                <li><Link href="/ki-automatisierung-kosten/">Kosten</Link></li>
              </ul>
            </div>
            <div>
              <p className="fuss-titel">Region</p>
              <ul>
                <li><Link href="/ki-automatisierung-lahr/">KI &amp; Automatisierung Lahr</Link></li><li><Link href="/ki-automatisierung-offenburg/">KI &amp; Automatisierung Offenburg</Link></li>
                <li><Link href="/ki-automatisierung-friesenheim/">Friesenheim</Link></li><li><Link href="/ki-automatisierung-ettenheim/">Ettenheim</Link></li>
                <li><Link href="/ki-automatisierung-kehl/">Kehl</Link></li><li><Link href="/ki-automatisierung-oberkirch/">Oberkirch</Link></li>
                <li><Link href="/ki-automatisierung-ortenau/">Alle Orte der Ortenau</Link></li><li><Link href="/ki-fuer-handwerksbetriebe/">KI für Handwerk</Link></li>
                <li><Link href="/ki-fuer-buero-und-dienstleister/">KI für Büros</Link></li>
              </ul>
            </div>
            <div>
              <p className="fuss-titel">Internet, Handy &amp; IT</p>
              <ul>
                <li><Link href="/internet-handy/">Internet &amp; Handy vergleichen</Link></li><li><Link href="/ratgeber/glasfaser/">Glasfaser</Link></li>
                <li><Link href="/ratgeber/mobilfunk/">Handytarife</Link></li><li><Link href="/ratgeber/ortenau/">Breitband Ortenau</Link></li>
                <li><Link href="/it-hilfe/">IT-Hilfe Offenburg</Link></li><li><a href={`${WEBGUARD}/`}>Strom, Gas &amp; Reise ↗</a></li>
                <li><Link href="/ueber-uns/">Über mich</Link></li><li><Link href="/kontakt/">Kontakt</Link></li>
              </ul>
            </div>
          </div>
          <p className="fuss-unten">© {new Date().getFullYear()} Technik-Lanz, Lahr · <Link href="/impressum/">Impressum</Link> · <Link href="/datenschutz/">Datenschutz</Link> · <Link href="/werbehinweis/">Werbehinweis</Link> · Alle Texte sind eigene Inhalte. Vergleichsrechner powered by TARIFCHECK24 GmbH.</p>
        </footer>
      </body>
    </html>
  )
}
