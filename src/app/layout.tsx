import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import ThemeToggle, { THEMA_SKRIPT } from '@/components/ThemeToggle'
import Icon from '@/components/Icon'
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
}
export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#ffffff' }, { media: '(prefers-color-scheme: dark)', color: '#0d0f12' }],
}

const Marke = ({ hell = false }: { hell?: boolean }) => (
  <Link href="/" className={`marke ${hell ? 'marke-hell' : ''}`}>
    <span className="marke-zeichen" aria-hidden="true">&lt;TL/&gt;</span>
    <span><b>Technik-Lanz</b><small>Internet, Handy &amp; IT aus Offenburg</small></span>
  </Link>
)

// LocalBusiness mit Angaben aus dem Impressum (NAP)
const ORTE = ['Offenburg', 'Oberkirch', 'Appenweier', 'Willstätt', 'Gengenbach', 'Schutterwald', 'Neuried', 'Kehl', 'Lahr']
const LOCAL_BUSINESS = {
  '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': 'https://technik-lanz.de/#betrieb',
  name: 'Technik-Lanz', alternateName: 'Technik-Lanz – IT-Hilfe Offenburg', url: 'https://technik-lanz.de/',
  description: 'IT-Hilfe vor Ort in Offenburg und Umgebung: PC-Hilfe, WLAN und Router einrichten, Drucker, Datensicherung, Smartphone und Tablet. Dazu Ratgeber und Vergleiche für Internet- und Handytarife.',
  image: 'https://technik-lanz.de/logo.png', logo: 'https://technik-lanz.de/logo.png',
  telephone: '+49-174-263-8614', email: BETRIEB.email,
  founder: { '@type': 'Person', name: BETRIEB.inhaber },
  address: { '@type': 'PostalAddress', streetAddress: BETRIEB.strasse, postalCode: '77656', addressLocality: 'Offenburg', addressRegion: 'Baden-Württemberg', addressCountry: 'DE' },
  geo: { '@type': 'GeoCoordinates', latitude: 48.4721, longitude: 7.9416 },
  areaServed: [...ORTE.map((n) => ({ '@type': 'City', name: n })), { '@type': 'AdministrativeArea', name: 'Ortenaukreis' }],
  knowsAbout: ['WLAN einrichten', 'Mesh-WLAN', 'Router einrichten', 'Glasfaser', 'DSL', 'PC-Hilfe', 'Windows', 'Datensicherung', 'Drucker einrichten', 'Smartphone einrichten'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'IT-Hilfe vor Ort',
    itemListElement: [
      ['PC-Hilfe', '/it-hilfe/pc-hilfe-offenburg/'], ['WLAN einrichten', '/it-hilfe/wlan-einrichten-offenburg/'],
      ['Router einrichten', '/it-hilfe/router-einrichten-offenburg/'], ['Kostenlose telefonische Ersteinschätzung', '/it-hilfe/'],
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
            <nav aria-label="Hauptnavigation">
              <Link href="/ratgeber/glasfaser/">Glasfaser</Link>
              <Link href="/ratgeber/dsl/">DSL</Link>
              <Link href="/ratgeber/mobilfunk/">Handy</Link>
              <Link href="/ratgeber/ortenau/">Ortenau</Link>
              <Link href="/it-hilfe/">IT-Hilfe</Link>
            </nav>
            <ThemeToggle />
          </div>
        </header>
        <div id="inhalt">{children}</div>

        <section className="vers" aria-label="Bibelvers">
          <div className="vers-in">
            <Icon name="herz" size={28} />
            <blockquote>„Also hat Gott die Welt geliebt, daß er seinen eingeborenen Sohn gab, auf daß alle, die an ihn glauben, nicht verloren werden, sondern das ewige Leben haben.“</blockquote>
            <cite>Johannes 3,16 · Lutherbibel 1912</cite>
            <div><span className="liebt">Jesus liebt dich.</span></div>
          </div>
        </section>

        <footer className="fuss">
          <div className="fuss-in">
            <div className="fuss-marke">
              <Marke hell />
              <p>{BETRIEB.inhaber} · {BETRIEB.strasse} · {BETRIEB.plzOrt}<br />
                <a href="tel:+491742638614">{BETRIEB.telefon}</a> · <a href={`mailto:${BETRIEB.email}`}>{BETRIEB.email}</a></p>
              <ThemeToggle />
            </div>
            <div>
              <p className="fuss-titel">Ratgeber</p>
              <ul>
                <li><Link href="/ratgeber/glasfaser/">Glasfaser</Link></li><li><Link href="/ratgeber/dsl/">DSL &amp; Kabel</Link></li>
                <li><Link href="/ratgeber/mobilfunk/">Mobilfunk</Link></li><li><Link href="/ratgeber/internetgeschwindigkeit-messen/">Speedtest</Link></li>
                <li><Link href="/ratgeber/">Alle Ratgeber</Link></li>
              </ul>
            </div>
            <div>
              <p className="fuss-titel">Region Ortenau</p>
              <ul>
                <li><Link href="/ratgeber/ortenau/">Breitband Ortenau</Link></li><li><Link href="/ratgeber/ortenau/offenburg/">Offenburg</Link></li>
                <li><Link href="/ratgeber/ortenau/oberkirch/">Oberkirch</Link></li><li><Link href="/ratgeber/ortenau/kehl/">Kehl</Link></li>
                <li><Link href="/ratgeber/ortenau/lahr/">Lahr</Link></li>
              </ul>
            </div>
            <div>
              <p className="fuss-titel">IT-Hilfe</p>
              <ul>
                <li><Link href="/it-hilfe/pc-hilfe-offenburg/">PC-Hilfe Offenburg</Link></li>
                <li><Link href="/it-hilfe/wlan-einrichten-offenburg/">WLAN einrichten</Link></li>
                <li><Link href="/it-hilfe/router-einrichten-offenburg/">Router einrichten</Link></li>
                <li><a href={`${WEBGUARD}/`}>Strom, Gas &amp; Reise ↗</a></li>
              </ul>
            </div>
          </div>
          <p className="fuss-unten">© {new Date().getFullYear()} Technik-Lanz, Offenburg · <Link href="/impressum/">Impressum</Link> · <Link href="/datenschutz/">Datenschutz</Link> · <Link href="/werbehinweis/">Werbehinweis</Link> · Alle Ratgebertexte sind eigene Inhalte. Vergleichsrechner powered by TARIFCHECK24 GmbH.</p>
        </footer>
      </body>
    </html>
  )
}
