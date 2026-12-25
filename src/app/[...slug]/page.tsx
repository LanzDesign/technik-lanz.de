import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import SeitenAnsicht from '@/components/SeitenAnsicht'
import { seiten, seiteFuer, kurzBeschreibung, OG_BILD } from '@/content/seiten'

export const dynamicParams = false

const pfad = (slug: string[]) => '/' + slug.join('/') + '/'

export function generateStaticParams() {
  return seiten.filter((s) => s.path !== '/').map((s) => ({ slug: s.path.split('/').filter(Boolean) }))
}

export function generateMetadata({ params }: { params: { slug: string[] } }): Metadata {
  const s = seiteFuer(pfad(params.slug))
  if (!s) return {}
  return {
    title: { absolute: s.title },
    description: kurzBeschreibung(s.description),
    alternates: { canonical: s.path },
    openGraph: { title: s.title, description: kurzBeschreibung(s.description), url: s.path, siteName: 'Technik-Lanz', locale: 'de_DE', images: [OG_BILD], type: s.typ === 'artikel' ? 'article' : 'website' },
    twitter: { card: 'summary_large_image', title: s.title, description: kurzBeschreibung(s.description), images: [OG_BILD.url] },
  }
}

export default function Unterseite({ params }: { params: { slug: string[] } }) {
  const s = seiteFuer(pfad(params.slug))
  if (!s) notFound()
  return <SeitenAnsicht s={s} />
}
