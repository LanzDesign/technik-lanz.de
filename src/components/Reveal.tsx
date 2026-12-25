'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Blendet Elemente mit der Klasse „reveal“ sanft ein, sobald sie ins Bild kommen.
// Ohne JavaScript oder bei „weniger Bewegung“ bleibt alles sofort sichtbar.
export default function Reveal() {
  const pfad = usePathname()
  useEffect(() => {
    const el = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.in)'))
    if (!el.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      el.forEach((e) => e.classList.add('in'))
      return
    }
    document.documentElement.classList.add('js')
    const io = new IntersectionObserver((eintraege) => {
      eintraege.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    el.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [pfad])
  return null
}
