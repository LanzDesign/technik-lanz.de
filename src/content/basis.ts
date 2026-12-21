// Gemeinsame Konstanten und Typen (eigene Datei, damit seiten.ts und ki.ts sich nicht gegenseitig importieren).
export const SITE = 'https://technik-lanz.de'
export const STAND = '2026-12-02'
export const KI_STAND = '2026-12-21'
export const BETRIEB = {
  name: 'Technik-Lanz', inhaber: 'Daniel Lanz', ort: 'Offenburg',
  strasse: 'Vogelbeerweg 5', plzOrt: '77656 Offenburg', telefon: '+49 174 263 8614', email: 'info@technik-lanz.de',
}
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
