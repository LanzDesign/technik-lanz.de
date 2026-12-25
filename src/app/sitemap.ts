import type { MetadataRoute } from 'next'
import { seiten, SITE } from '@/content/seiten'
import { SITE_GEAENDERT } from '@/content/basis'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return seiten.map((s) => ({
    url: SITE + s.path,
    lastModified: SITE_GEAENDERT,
    changeFrequency: s.typ === 'recht' ? 'yearly' : 'monthly',
    priority: s.prio ?? 0.6,
  }))
}
