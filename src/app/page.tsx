import type { Metadata } from 'next'
import Link from 'next/link'
import Icon from '@/components/Icon'
import { SchemaScript, Karte } from '@/components/SeitenAnsicht'
import { seiteFuer, WEBGUARD } from '@/content/seiten'

const s = seiteFuer('/')!

export const metadata: Metadata = {
  title: { absolute: s.title },
  description: s.description,
  alternates: { canonical: '/' },
  openGraph: { title: s.title, description: s.description, url: '/' },
}

const INTERN = [
  { path: '/ratgeber/glasfaser/', icon: 'glasfaser', name: 'Glasfaser', text: 'Echte Glasfaser finden und buchen' },
  { path: '/ratgeber/dsl/', icon: 'dsl', name: 'DSL & Kabel', text: 'Mehr Tempo oder weniger zahlen' },
  { path: '/ratgeber/mobilfunk/', icon: 'handy', name: 'Handytarif', text: 'SIM-only, Netz, Datenvolumen' },
  { path: '/ratgeber/internetgeschwindigkeit-messen/', icon: 'tacho', name: 'Speedtest', text: 'Kommt an, was Sie bezahlen?' },
]
const PARTNER = [
  { path: '/strom/', icon: 'strom', name: 'Strom' },
  { path: '/gas/', icon: 'gas', name: 'Gas' },
  { path: '/oekostrom/', icon: 'oekostrom', name: 'Ökostrom' },
  { path: '/girokonto/', icon: 'girokonto', name: 'Girokonto' },
  { path: '/pauschalreise/', icon: 'pauschalreise', name: 'Pauschalreise' },
  { path: '/mietwagen/', icon: 'mietwagen', name: 'Mietwagen' },
]
const VERTRAUEN = ['Kostenlos und unverbindlich', 'Ratgeber vom IT-Profi', 'Rechner laden erst nach Ihrer Zustimmung', 'Persönlich erreichbar in Offenburg']

export default function Startseite() {
  return (
    <>
      <SchemaScript s={s} />
      <section className="hero">
        <div className="hero-in">
          <div className="hero-text">
            <p className="kicker"><Icon name="region" size={16} /> IT-Betrieb aus Offenburg</p>
            <h1>Schneller surfen, günstiger telefonieren – <span className="hervor">mit Rat vom IT-Profi</span></h1>
            <p className="hero-lead">
              Ich richte jeden Tag Router, WLAN und Anschlüsse ein. Hier erkläre ich, welcher Internet- und Handytarif
              wirklich passt – und Sie vergleichen die Angebote an Ihrer Adresse direkt.
            </p>
            <div className="hero-cta">
              <Link className="btn btn-gross" href="/ratgeber/glasfaser/#vergleich">Internet vergleichen <Icon name="pfeil" size={18} /></Link>
              <Link className="btn btn-hell btn-gross" href="/ratgeber/mobilfunk/#vergleich">Handytarife</Link>
            </div>
          </div>
          <div className="hero-wahl" id="vergleichen">
            <p className="hero-wahl-titel">Was möchten Sie vergleichen?</p>
            <div className="wahl-raster">
              {INTERN.map((sp) => (
                <Link key={sp.path} href={sp.path} className="wahl">
                  <span className="badge"><Icon name={sp.icon} size={22} /></span>
                  <strong>{sp.name}</strong>
                  <span>{sp.text}</span>
                </Link>
              ))}
              <a href={`${WEBGUARD}/strom/`} className="wahl">
                <span className="badge"><Icon name="strom" size={22} /></span>
                <strong>Strom &amp; Gas</strong>
                <span>Bei WebGuard Pro ↗</span>
              </a>
              <a href={`${WEBGUARD}/pauschalreise/`} className="wahl">
                <span className="badge"><Icon name="pauschalreise" size={22} /></span>
                <strong>Reise &amp; Mietwagen</strong>
                <span>Bei WebGuard Pro ↗</span>
              </a>
            </div>
          </div>
        </div>
        <ul className="vertrauen">
          {VERTRAUEN.map((v) => <li key={v}><Icon name="check" size={18} />{v}</li>)}
        </ul>
      </section>

      <section className="block">
        <div className="block-in">
          <h2 className="block-titel">In drei Schritten zum besseren Tarif</h2>
          <ol className="schritte">
            <li><span className="nr">1</span><strong>Verstehen</strong><p>Glasfaser, VDSL, SIM-only: Die Ratgeber erklären in wenigen Minuten, was Sie wirklich brauchen.</p></li>
            <li><span className="nr">2</span><strong>Vergleichen</strong><p>Der Vergleich zeigt, welche Tarife an Ihrer Adresse verfügbar sind – mit allen Kosten über die Laufzeit.</p></li>
            <li><span className="nr">3</span><strong>Wechseln</strong><p>Der neue Anbieter kündigt für Sie beim alten. Und wenn der Router danach zickt: Ich helfe vor Ort.</p></li>
          </ol>
        </div>
      </section>

      <section className="block block-hell">
        <div className="block-in">
          <h2 className="block-titel">Warum Technik-Lanz?</h2>
          <div className="gruende">
            <div className="grund">
              <span className="badge"><Icon name="werkzeug" size={22} /></span>
              <strong>Wissen aus der Praxis</strong>
              <p>Ich sehe jeden Tag, was hinter der Werbung steckt: echte Glasfaser oder nur VDSL, gutes WLAN oder Funkloch.</p>
            </div>
            <div className="grund">
              <span className="badge"><Icon name="euro" size={22} /></span>
              <strong>Offen finanziert</strong>
              <p>Ich verdiene an Vermittlungen über Vergleiche von CHECK24. Das steht auf jeder Seite – meine Texte bleiben trotzdem ehrlich.</p>
            </div>
            <div className="grund">
              <span className="badge"><Icon name="person" size={22} /></span>
              <strong>Ein Mensch, kein Callcenter</strong>
              <p>Daniel Lanz, Vogelbeerweg 5, Offenburg – mit Telefonnummer. Fragen? Einfach anrufen.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="block-in">
          <h2 className="block-titel">Noch mehr Fixkosten senken</h2>
          <p className="hinweis-klein" style={{ marginTop: 0 }}>Strom, Gas, Konto und Urlaub vergleichen Sie bei WebGuard Pro – ebenfalls ein Angebot von Technik-Lanz.</p>
          <div className="partner-raster">
            {PARTNER.map((p) => (
              <a key={p.path} href={`${WEBGUARD}${p.path}`} className="wahl">
                <span className="badge"><Icon name={p.icon} size={22} /></span>
                <strong>{p.name}</strong>
                <span>WebGuard Pro ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="block band">
        <div className="block-in band-in">
          <div>
            <p className="kicker kicker-hell"><Icon name="region" size={16} /> Region Ortenau</p>
            <h2>Glasfaser zwischen Rhein und Schwarzwald</h2>
            <p>Wer baut wo aus, was kostet der Hausanschluss, welches Netz funktioniert im Tal? Meine Ortsseiten fassen zusammen, was sich belegen lässt.</p>
            <div className="orte">
              <Link href="/ratgeber/ortenau/offenburg/">Offenburg</Link>
              <Link href="/ratgeber/ortenau/oberkirch/">Oberkirch</Link>
              <Link href="/ratgeber/ortenau/" className="orte-alle">Breitband in der Ortenau <Icon name="pfeil" size={16} /></Link>
            </div>
          </div>
          <svg className="band-grafik" viewBox="0 0 200 160" aria-hidden="true">
            <path d="M20 140 C50 120 40 80 70 60 S120 20 150 30 S190 70 180 110 S120 150 80 145 Z" fill="rgba(255,255,255,.06)" stroke="rgba(255,176,32,.55)" strokeWidth="2" />
            <path d="M40 120 L95 70 L82 40 M95 70 L130 95" stroke="rgba(255,176,32,.6)" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
            <circle cx="95" cy="70" r="6" fill="#ffb020" /><circle cx="82" cy="40" r="5" fill="#fff" /><circle cx="130" cy="95" r="4" fill="#fff" />
            <text x="105" y="66" fill="#fff" fontSize="11">Offenburg</text><text x="90" y="37" fill="#fff" fontSize="11">Oberkirch</text>
          </svg>
        </div>
      </section>

      <section className="block block-hell">
        <div className="block-in it-band">
          <div>
            <h2 style={{ marginTop: 0 }}>Tarif gebucht – und jetzt?</h2>
            <p>Der beste Tarif nützt nichts, wenn das WLAN nicht bis ins Wohnzimmer reicht. Als IT-Dienstleister in Offenburg richte ich Router, Mesh-WLAN und Netzwerke ein – zu Hause, im Büro und in der Praxis.</p>
            <Link className="btn" href="/it-hilfe/">IT-Hilfe vor Ort <Icon name="pfeil" size={18} /></Link>
          </div>
          <ul className="it-liste">
            <li><span className="badge"><Icon name="dsl" size={20} /></span>Router und Glasfaser-Modem einrichten</li>
            <li><span className="badge"><Icon name="glasfaser" size={20} /></span>WLAN im ganzen Haus</li>
            <li><span className="badge"><Icon name="werkzeug" size={20} /></span>Netzwerk für Büro und Praxis</li>
          </ul>
        </div>
      </section>

      <section className="block">
        <div className="block-in">
          <h2 className="block-titel">Beliebte Ratgeber</h2>
          <div className="karten">
            <Karte path="/ratgeber/glasfaser/" />
            <Karte path="/ratgeber/mobilfunk/" />
            <Karte path="/ratgeber/internetgeschwindigkeit-messen/" />
          </div>
          <p className="mehr"><Link href="/ratgeber/">Alle Ratgeber ansehen <Icon name="pfeil" size={16} /></Link></p>
        </div>
      </section>
    </>
  )
}
