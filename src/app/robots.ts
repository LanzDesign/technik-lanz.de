import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: 'https://technik-lanz.de/sitemap.xml', host: 'https://technik-lanz.de' }
}
