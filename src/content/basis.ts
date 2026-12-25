// Gemeinsame Konstanten und Typen (eigene Datei, damit seiten.ts und ki.ts sich nicht gegenseitig importieren).
export const SITE = 'https://technik-lanz.de'
export const STAND = '2026-12-02'
export const KI_STAND = '2026-12-21'
export const BETRIEB = {
  name: 'Technik-Lanz', inhaber: 'Daniel Lanz', ort: 'Lahr',
  strasse: 'Kaiserstuhlblick 3', plz: '77933', plzOrt: '77933 Lahr', telefon: '+49 174 263 8614', email: 'info@technik-lanz.de',
}
/** Letzte inhaltliche Änderung am Gesamtauftritt (Adresse im Footer auf allen Seiten); für lastmod in der Sitemap */
export const SITE_GEAENDERT = '2026-12-25'
export const WEBGUARD = 'https://webguard-pro.de'

export type Crumb = { name: string; path: string }
export type Seite = {
  path: string
  typ: 'start' | 'hub' | 'artikel' | 'recht' | 'leistung' | 'ort' | 'info'
  title: string
  description: string
  h1: string
  kurz?: string
  teaser?: string
  crumbs: Crumb[]
  stand: string
  prio?: number
  inhalt: string
  faq?: [string, string][]
  weiter?: string[]
  service?: string
  /** Gebiet im Schema-Namen des Service, Standard „Offenburg“ */
  gebiet?: string
  kern?: string[]
  icon?: string
}

/** Meta-Description auf Suchergebnis-Länge begrenzen (an Wortgrenze, mit Auslassungspunkten) */
export const kurzBeschreibung = (t: string, max = 160) => {
  if (t.length <= max) return t
  const k = t.slice(0, max - 1)
  return k.slice(0, k.lastIndexOf(' ')).replace(/[,:;–-]$/, '') + '…'
}
export const OG_BILD = { url: 'https://technik-lanz.de/og.png', width: 1200, height: 630, alt: 'Technik-Lanz: Individuelle Software und KI-Automatisierung aus Lahr' }
