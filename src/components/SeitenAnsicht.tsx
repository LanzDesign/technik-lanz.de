import Link from 'next/link'
import ConsentEmbed, { Widerruf } from './ConsentEmbed'
import Icon from './Icon'
import Anfrage from './Anfrage'
import Demos from './Demos'
import { ORTSLISTE } from '@/content/orte'
import { seiten, SITE, BETRIEB, ICON, KERNPUNKTE, type Seite } from '@/content/seiten'
import werbemittel from '@/werbemittel.json'

type WM = Record<string, Record<string, string | null> | undefined>
const WMD = werbemittel as unknown as WM
const AGB = Object.values(WMD).map((v) => v?.agb?.match(/https?:\/\/[^\s"'<>]+/)?.[0]).find(Boolean) ?? null

const TITEL: Record<string, string> = { dsl: 'DSL- und Glasfaser-Tarife', mobilfunk: 'Handytarife' }
const ZIEL: Record<string, string> = { dsl: '/ratgeber/glasfaser/', mobilfunk: '/ratgeber/mobilfunk/' }
// Was man für den Vergleich bereitlegen sollte – Inhalt der Vorbereitungskarte
const VORBEREITEN: Record<string, string[]> = {
  dsl: ['Ihre genaue Adresse (Verfügbarkeit hängt von der Straße ab)', 'Gewünschte Geschwindigkeit', 'Daten des bisherigen Vertrags für den Wechsel'],
  mobilfunk: ['Datenverbrauch der letzten Monate (Handy-Einstellungen)', 'Wunschnetz nach Ihrer Erfahrung', 'Bisherige Rufnummer für die Mitnahme'],
}

const Kommentar = ({ text }: { text: string }) => (
  <span hidden dangerouslySetInnerHTML={{ __html: `<!-- TODO CHECK24 CODE: ${text} -->` }} />
)

function Rechner({ sparte }: { sparte: string }) {
  const code = WMD[sparte]?.rechner ?? null
  const kurz = WMD[sparte]?.kurzrechner ?? null
  const link = WMD[sparte]?.direktlink?.match(/https?:\/\/[^\s"'<>]+/)?.[0] ?? null
  return (
    <section className="rechner" id="vergleich" aria-label="Tarifvergleich">
      <div className="rechner-kopf">
        <span className="badge"><Icon name={sparte} size={20} /></span>
        <div>
          <h2>Welche {TITEL[sparte]} gibt es für Sie?</h2>
          <p>Kostenlos, unverbindlich, in wenigen Minuten – Sie entscheiden erst danach</p>
        </div>
      </div>
      {code ? (
        <ConsentEmbed code={code} titel={`Vergleichsrechner für ${TITEL[sparte]}`} />
      ) : kurz || link ? (
        <div className="vorbereiten schnell">
          <Kommentar text={`${sparte}.rechner (großer Rechner fehlt, Kurzrechner/Direktlink als Ersatz)`} />
          <div className="schnell-raster">
            <div>
              <p className="vorbereiten-titel"><Icon name="liste" size={18} /> Das brauchen Sie</p>
              <ul className="haken">
                {(VORBEREITEN[sparte] ?? []).map((v) => <li key={v}><Icon name="check" size={18} />{v}</li>)}
              </ul>
              {link && (
                <a className="btn btn-gross" href={link} rel="sponsored nofollow noopener" target="_blank">
                  Verfügbare Tarife anzeigen <Icon name="pfeil" size={18} />
                </a>
              )}
              {link && <p className="klein">Öffnet den Vergleich von CHECK24 in einem neuen Tab. Erst dort geben Sie Ihre Daten ein.</p>}
            </div>
            {kurz && <div className="schnell-widget"><ConsentEmbed code={kurz} titel={`Schnellvergleich für ${TITEL[sparte]}`} klein /></div>}
          </div>
        </div>
      ) : (
        <div className="vorbereiten">
          <Kommentar text={`${sparte}.rechner`} />
          <p className="vorbereiten-titel"><Icon name="liste" size={18} /> Vergleich vorbereiten</p>
          <p>Halten Sie diese Angaben bereit, dann ist der Vergleich schnell erledigt:</p>
          <ul className="haken">
            {(VORBEREITEN[sparte] ?? []).map((v) => <li key={v}><Icon name="check" size={18} />{v}</li>)}
          </ul>
          <p className="vorbereiten-fuss"><Icon name="uhr" size={16} /> Der Vergleichsrechner wird hier in Kürze eingebunden.</p>
        </div>
      )}
      <p className="powered">
        powered by TARIFCHECK24 GmbH
        {AGB && <> · <a href={AGB} target="_blank" rel="nofollow noopener">AGB &amp; Datenschutz der Vergleiche</a></>}
      </p>
    </section>
  )
}

function Kurzrechner({ sparte, seiteHatRechner }: { sparte: string; seiteHatRechner: boolean }) {
  // Das Widget hat eine feste HTML-ID und darf pro Seite nur einmal vorkommen.
  const code = seiteHatRechner ? null : (WMD[sparte]?.kurzrechner ?? null)
  return (
    <aside className="stoerer" aria-label="Anzeige">
      <span className="anz">Anzeige</span>
      {code ? (
        <>
          <ConsentEmbed code={code} titel={`Schnellvergleich für ${TITEL[sparte]}`} klein />
          <p className="powered">powered by TARIFCHECK24 GmbH</p>
        </>
      ) : (
        <div className="stoerer-in">
          {!seiteHatRechner && <Kommentar text={`${sparte}.kurzrechner`} />}
          <span className="badge"><Icon name={sparte} size={20} /></span>
          <div>
            <strong>Wie viel können Sie sparen?</strong>
            <p>Der Vergleich zeigt es in wenigen Minuten.</p>
          </div>
          <a className="btn" href={`${ZIEL[sparte]}#vergleich`}>Zum Vergleich <Icon name="pfeil" size={18} /></a>
        </div>
      )}
    </aside>
  )
}

function Stoerer({ sparte, text }: { sparte: string; text: string }) {
  const banner = WMD[sparte]?.banner ?? null
  return (
    <aside className="stoerer" aria-label="Anzeige">
      <span className="anz">Anzeige</span>
      <div className="stoerer-in">
        <span className="badge"><Icon name={sparte} size={20} /></span>
        <p>{text}</p>
        <a className="btn" href={`${ZIEL[sparte]}#vergleich`}>Zum Vergleich <Icon name="pfeil" size={18} /></a>
      </div>
      {banner ? <ConsentEmbed code={banner} titel="Werbebanner" klein /> : <Kommentar text={`${sparte}.banner`} />}
    </aside>
  )
}

function Banner({ sparte }: { sparte: string }) {
  const banner = WMD[sparte]?.banner ?? null
  return banner ? (
    <aside className="stoerer" aria-label="Anzeige"><span className="anz">Anzeige</span>
      <ConsentEmbed code={banner} titel="Werbebanner" klein /></aside>
  ) : <Kommentar text={`${sparte}.banner`} />
}

// Direktlinks stehen mitten im Fließtext und werden deshalb als HTML-String ersetzt.
function direktlinks(html: string) {
  return html.replace(/\{\{link:(\w+)\|([^}]+)\}\}/g, (_, sparte: string, text: string) => {
    const code = WMD[sparte]?.direktlink ?? null
    const url = code?.match(/https?:\/\/[^\s"'<>]+/)?.[0]
    if (!url) {
      const ersatz = sparte === 'girokonto' ? text : `<a href="${ZIEL[sparte]}#vergleich">${text}</a>`
      return `<!-- TODO CHECK24 CODE: ${sparte}.direktlink -->${ersatz}`
    }
    return `<a href="${url}" rel="sponsored nofollow noopener" target="_blank">${text}</a>`
  })
}

export function Kontakt({ variante = 'it' }: { variante?: string }) {
  const ki = variante === 'ki'
  return (
    <aside className="kontakt" id="kontakt" aria-label="Kontakt">
      <div className="kontakt-text">
        <p className="kontakt-titel">{ki ? 'Kostenloses Erstgespräch zu KI und Automatisierung' : 'Kostenlose Ersteinschätzung am Telefon'}</p>
        <ul className="haken">
          <li><Icon name="check" size={18} />10–15 Minuten, kostenlos und unverbindlich</li>
          <li><Icon name="check" size={18} />Rückmeldung innerhalb von 24 Stunden (Mo–Fr)</li>
          <li><Icon name="check" size={18} />Transparentes Angebot vorab – nach Aufwand oder vereinbartem Festpreis</li>
        </ul>
      </div>
      <div className="kontakt-knoepfe">
        <a className="btn btn-gross" href="tel:+491742638614"><Icon name="handy" size={18} /> 0174 263 8614</a>
        <a className="btn btn-line" href={`mailto:info@technik-lanz.de?subject=${ki ? 'Anfrage%20KI%20und%20Automatisierung' : 'Anfrage%20IT-Hilfe'}`}>E-Mail schreiben</a>
        <p className="klein">Daniel Lanz · Technik-Lanz · Lahr</p>
      </div>
    </aside>
  )
}

function ImpressumHinweise() {
  const codes = Array.from(new Set(Object.keys(TITEL).map((k) => WMD[k]?.impressum).filter(Boolean))) as string[]
  if (!codes.length) return <Kommentar text="impressum-hinweise" />
  return <>{codes.map((c, i) => <div key={i} dangerouslySetInnerHTML={{ __html: c }} />)}</>
}

const slug = (t: string) => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/ä/g, 'ae').replace(/ö/g, 'oe')
  .replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Lead-Absatz herauslösen, Zwischenüberschriften mit Ankern versehen
function aufbereiten(html: string) {
  let lead = ''
  let rest = html.replace(/^\s*<p class="lead">([\s\S]*?)<\/p>/, (_, l: string) => { lead = l; return '' })
  const toc: { id: string; text: string }[] = []
  rest = rest.replace(/<h2( id="[^"]*")?>([\s\S]*?)<\/h2>/g, (_, idAttr: string | undefined, text: string) => {
    const id = idAttr ? idAttr.slice(5, -1) : slug(text)
    toc.push({ id, text: text.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&') })
    return `<h2 id="${id}">${text}</h2>`
  })
  return { lead, rest: direktlinks(rest), toc }
}

function Inhalt({ html }: { html: string }) {
  const seiteHatRechner = /\{\{rechner:/.test(html)
  const teile = html.split(/(\{\{[^}]+\}\})/g)
  return (
    <>
      {teile.map((t, i) => {
        const m = t.match(/^\{\{(\w+)(?::(\w+))?(?:\|([^}]+))?\}\}$/)
        if (!m) return t.trim() ? <div key={i} className="inhalt" dangerouslySetInnerHTML={{ __html: t }} /> : null
        const [, art, sparte = '', text = ''] = m
        switch (art) {
          case 'rechner': return <Rechner key={i} sparte={sparte} />
          case 'kurzrechner': return <Kurzrechner key={i} sparte={sparte} seiteHatRechner={seiteHatRechner} />
          case 'stoerer': return <Stoerer key={i} sparte={sparte} text={text} />
          case 'banner': return <Banner key={i} sparte={sparte} />
          case 'impressum': return <ImpressumHinweise key={i} />
          case 'widerruf': return <Widerruf key={i} />
          case 'kontakt': return <Kontakt key={i} variante={sparte} />
          case 'demos': return <Demos key={i} />
          case 'anfrage': return <div key={i} className="kontakt-formular"><div className="anfrage-karte"><Anfrage /></div></div>
          default: return null
        }
      })}
    </>
  )
}

function schema(s: Seite) {
  const crumbs = [{ name: 'Startseite', path: '/' }, ...s.crumbs]
  const g: object[] = []
  if (s.crumbs.length) g.push({
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: SITE + c.path })),
  })
  const publisher = {
    '@type': 'LocalBusiness', name: BETRIEB.name, url: SITE + '/', logo: SITE + '/logo.png',
  }
  if (s.typ === 'artikel') g.push({
    '@type': 'Article', headline: s.h1, description: s.description, inLanguage: 'de-DE',
    mainEntityOfPage: SITE + s.path, datePublished: s.stand, dateModified: s.stand,
    author: { '@type': 'Person', '@id': SITE + '/ueber-uns/#person', name: BETRIEB.inhaber, url: SITE + '/ueber-uns/', jobTitle: 'Inhaber und Softwareentwickler', worksFor: { '@type': 'ProfessionalService', '@id': SITE + '/#betrieb', name: BETRIEB.name }, knowsAbout: ['Softwareentwicklung', 'Python', 'Django', 'React', 'KI-Automatisierung', 'Prozessautomatisierung'], sameAs: ['https://github.com/LanzDesign', 'https://www.instagram.com/technik.lanz', 'https://www.youtube.com/@techniklanz'] }, publisher,
  })
  else if (s.typ === 'start') g.push({ '@type': 'WebSite', '@id': SITE + '/#website', name: 'Technik-Lanz', url: SITE + '/', inLanguage: 'de-DE', publisher })
  else g.push({ '@type': s.path === '/kontakt/' ? 'ContactPage' : s.path === '/ueber-uns/' ? 'AboutPage' : 'WebPage', name: s.h1, url: SITE + s.path, inLanguage: 'de-DE', isPartOf: { '@id': SITE + '/#website' } })
  if (s.service) {
    const ki = !s.path.startsWith('/it-hilfe')
    g.push({
      '@type': 'Service', name: `${s.service} in ${s.gebiet ?? 'Offenburg'}`, serviceType: s.service, description: s.description, url: SITE + s.path,
      provider: { '@type': 'ProfessionalService', name: BETRIEB.name, '@id': SITE + '/#betrieb' },
      areaServed: ORTSLISTE.some((o) => o.path === s.path) ? [{ '@type': 'City', name: s.gebiet! }] : (ki ? ['Lahr', 'Offenburg', 'Kehl', 'Achern', 'Oberkirch', 'Gengenbach', 'Ettenheim'] : ['Offenburg', 'Oberkirch', 'Appenweier', 'Willstätt', 'Gengenbach', 'Zell am Harmersbach', 'Schutterwald', 'Neuried'])
        .map((n) => ({ '@type': 'City', name: n })).concat(ki ? [{ '@type': 'AdministrativeArea', name: 'Ortenaukreis' }] : []),
    })
  }
  if (s.path === '/ueber-uns/') g.push({
    '@type': 'Person', '@id': SITE + '/ueber-uns/#person', name: BETRIEB.inhaber, jobTitle: 'Inhaber und Softwareentwickler', url: SITE + '/ueber-uns/',
    worksFor: { '@type': 'ProfessionalService', '@id': SITE + '/#betrieb', name: BETRIEB.name },
    address: { '@type': 'PostalAddress', addressLocality: BETRIEB.ort, postalCode: BETRIEB.plz, addressCountry: 'DE' },
    knowsAbout: ['Softwareentwicklung', 'Python', 'Django', 'React', 'KI-Automatisierung', 'Prozessautomatisierung'],
    sameAs: ['https://github.com/LanzDesign', 'https://www.instagram.com/technik.lanz', 'https://www.youtube.com/@techniklanz'],
  })
  if (s.faq?.length) g.push({
    '@type': 'FAQPage',
    mainEntity: s.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  })
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g })
}

export function SchemaScript({ s }: { s: Seite }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema(s) }} />
}

export function Karte({ path }: { path: string }) {
  const z = seiten.find((x) => x.path === path)!
  return (
    <Link className="karte" href={path}>
      <span className="badge"><Icon name={z.icon ?? ICON[path] ?? 'ratgeber'} size={20} /></span>
      <strong>{z.kurz ?? z.h1}</strong>
      <span>{z.teaser}</span>
    </Link>
  )
}

export default function SeitenAnsicht({ s }: { s: Seite }) {
  const crumbs = [{ name: 'Startseite', path: '/' }, ...s.crumbs]
  const hatWerbung = /\{\{(rechner|kurzrechner|stoerer|banner|link):/.test(s.inhalt)
  const hatRechner = /\{\{rechner:/.test(s.inhalt)
  const { lead, rest, toc } = aufbereiten(s.inhalt)
  const kern = s.kern ?? KERNPUNKTE[s.path]
  const symbol = s.icon ?? ICON[s.path]
  const istKi = !/^\/(ratgeber|it-hilfe|internet-handy|werbehinweis)/.test(s.path)
  const recht = s.typ === 'recht'
  const mitSeitenleiste = !recht && toc.length >= 3

  return (
    <>
      <SchemaScript s={s} />
      <header className={`kopf ${recht ? 'kopf-schlicht' : ''}`}>
        <div className="kopf-in">
          {s.crumbs.length > 0 && (
            <nav className="crumbs" aria-label="Brotkrumen"><ol>
              {crumbs.map((c, i) => (
                <li key={c.path}>{i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.path}>{c.name}</Link>}</li>
              ))}
            </ol></nav>
          )}
          <div className="kopf-titel">
            {symbol && <span className="badge badge-gross"><Icon name={symbol} size={28} /></span>}
            <h1>{s.h1}</h1>
          </div>
          {lead && <p className="lead" dangerouslySetInnerHTML={{ __html: lead }} />}
          {!recht && (
            <div className="kopf-meta">
              <span className="autor"><span className="avatar" aria-hidden="true">DL</span>{BETRIEB.inhaber}, Technik-Lanz Lahr</span>
              <span className="datum">Aktualisiert am {s.stand.split('-').reverse().join('.')}</span>
              {hatRechner && <a className="btn" href="#vergleich">Jetzt vergleichen <Icon name="pfeil" size={18} /></a>}
              {!hatRechner && istKi && <a className="btn" href="/kontakt/">Erstgespräch anfragen <Icon name="pfeil" size={18} /></a>}
            </div>
          )}
        </div>
      </header>

      <div className={`rumpf ${mitSeitenleiste ? 'mit-leiste' : ''}`}>
        <main className="artikel">
          {hatWerbung && (
            <p className="hinweis">
              <Icon name="info" size={18} />
              <span><strong>Werbehinweis:</strong> Diese Seite enthält Affiliate-Werbung (Vergleichsrechner, Banner und
              Links von CHECK24). Kommt darüber ein verifizierter Vertragsabschluss oder eine verifizierte Anfrage zustande,
              erhalte ich eine Provision. Für Sie entstehen keine Mehrkosten. <Link href="/werbehinweis/">Mehr dazu</Link></span>
            </p>
          )}
          {kern && (
            <section className="kern" aria-label="Das Wichtigste in Kürze">
              <p className="kern-titel">Das Wichtigste in Kürze</p>
              <ul className="haken">{kern.map((k) => <li key={k}><Icon name="check" size={18} />{k}</li>)}</ul>
            </section>
          )}
          <Inhalt html={rest} />
          {s.faq?.length ? (
            <section className="faq">
              <h2 id="haeufige-fragen">Häufige Fragen</h2>
              {s.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </section>
          ) : null}
          {!recht && (
            <aside className="autorbox">
              <span className="avatar avatar-gross" aria-hidden="true">DL</span>
              <div>
                <p className="autorbox-name">{BETRIEB.inhaber}</p>
                {istKi ? (
                  <p>IT-Dienstleister aus Lahr. Ich helfe Betrieben in Lahr, Offenburg und der Ortenau, Routinearbeit mit KI und
                    Automatisierung zu verkleinern – verständlich erklärt und mit Blick auf den Datenschutz. <a href="/ki-automatisierung/">KI &amp; Automatisierung</a> · <a href="/kontakt/">Kontakt</a></p>
                ) : (
                  <p>IT-Dienstleister aus Lahr. Aus der Praxis mit Routern, WLAN und PCs weiß ich, wo es typischerweise hakt.
                    Diese Ratgeber schreibe ich selbst – damit Sie Verträge verstehen, bevor Sie sie abschließen. <a href="/it-hilfe/">IT-Hilfe vor Ort</a></p>
                )}
              </div>
            </aside>
          )}
          {s.weiter?.length ? (
            <section>
              <h2>Weiterlesen</h2>
              <div className="karten">{s.weiter.map((p) => <Karte key={p} path={p} />)}</div>
            </section>
          ) : null}
        </main>

        {mitSeitenleiste && (
          <aside className="leiste">
            <nav className="toc" aria-label="Inhalt">
              <p className="toc-titel">Inhalt</p>
              <ol>
                {toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}
                {s.faq?.length ? <li><a href="#haeufige-fragen">Häufige Fragen</a></li> : null}
              </ol>
            </nav>
            {hatRechner ? (
              <div className="leiste-cta">
                <p><strong>Direkt zum Vergleich</strong></p>
                <p>Kostenlos, unverbindlich, in wenigen Minuten.</p>
                <a className="btn btn-block" href="#vergleich">Jetzt vergleichen</a>
              </div>
            ) : istKi ? (
              <div className="leiste-cta">
                <p><strong>Kostenloses Erstgespräch</strong></p>
                <p>10–15 Minuten am Telefon, unverbindlich.</p>
                <a className="btn btn-block" href="tel:+491742638614">0174 263 8614</a>
              </div>
            ) : null}
          </aside>
        )}
      </div>
    </>
  )
}
