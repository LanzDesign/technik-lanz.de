import type { MetadataRoute } from 'next'
import { seiten, SITE } from '@/content/seiten'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return seiten.map((s) => ({
    url: SITE + s.path,
    lastModified: s.stand,
    changeFrequency: s.typ === 'recht' ? 'yearly' : 'monthly',
    priority: s.prio ?? 0.6,
  }))
}
