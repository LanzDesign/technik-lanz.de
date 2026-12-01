/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',      // reine statische Seite, ausgeliefert von nginx
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
}

export default nextConfig
