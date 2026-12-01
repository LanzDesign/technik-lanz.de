'use client'

import { useEffect, useState } from 'react'
import Icon from './Icon'

type Thema = 'system' | 'light' | 'dark'
const KEY = 'tl-theme'

function anwenden(t: Thema) {
  const html = document.documentElement
  if (t === 'system') html.removeAttribute('data-theme')
  else html.setAttribute('data-theme', t)
}

// Drei Zustände: Systemeinstellung (Standard), hell, dunkel – lokal im Browser gespeichert.
export default function ThemeToggle() {
  const [thema, setThema] = useState<Thema>('system')

  useEffect(() => {
    try { setThema((localStorage.getItem(KEY) as Thema) || 'system') } catch {}
  }, [])

  const waehlen = (t: Thema) => {
    setThema(t)
    anwenden(t)
    try { t === 'system' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, t) } catch {}
  }

  const knopf = (t: Thema, icon: string, label: string) => (
    <button type="button" aria-pressed={thema === t} aria-label={label} title={label} onClick={() => waehlen(t)}>
      <Icon name={icon} size={17} />
    </button>
  )

  return (
    <div className="thema" role="group" aria-label="Darstellung">
      {knopf('system', 'monitor', 'Wie System')}
      {knopf('light', 'sonne', 'Hell')}
      {knopf('dark', 'mond', 'Dunkel')}
    </div>
  )
}

// Läuft vor dem ersten Zeichnen, damit beim Laden nichts aufblitzt.
export const THEMA_SKRIPT = `try{var t=localStorage.getItem('${KEY}');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}`
