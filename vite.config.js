import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { site, seo } from './src/config.js'
import { faqs, plans } from './src/data.js'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Construye el JSON-LD (datos estructurados) a partir de config.js y data.js
function structuredData() {
  const sameAs = [site.instagram, site.facebook, site.tiktok].filter(Boolean)
  const graph = [
    {
      '@type': 'ProfessionalService',
      '@id': `${site.url}/#negocio`,
      name: site.brand,
      description: seo.description,
      url: `${site.url}/`,
      image: `${site.url}/og-image.png`,
      telephone: `+${site.whatsapp}`,
      priceRange: '$$',
      address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: site.country },
      areaServed: { '@type': 'Country', name: site.countryName },
      ...(site.owner ? { founder: { '@type': 'Person', name: site.owner, jobTitle: 'Desarrollador web especializado en plataformas de rifas' } } : {}),
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      '@type': 'Service',
      name: 'Diseño y desarrollo de páginas web para rifas y sorteos',
      serviceType: 'Desarrollo web de plataformas de rifas online',
      provider: { '@id': `${site.url}/#negocio` },
      areaServed: { '@type': 'Country', name: site.countryName },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Planes de páginas web para rifas',
        itemListElement: plans.map((p) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: `Página web para rifas — ${p.name}`, description: p.desc },
          priceCurrency: 'COP',
          ...(p.setupValue ? { price: p.setupValue } : {}),
          priceSpecification: [
            ...(p.setupValue ? [{ '@type': 'PriceSpecification', price: p.setupValue, priceCurrency: 'COP', name: 'Implementación' }] : []),
            { '@type': 'UnitPriceSpecification', price: p.monthlyValue, priceCurrency: 'COP', unitCode: 'MON', name: 'Mensualidad' },
          ],
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#web`,
      url: `${site.url}/`,
      name: site.brand,
      inLanguage: 'es-CO',
      publisher: { '@id': `${site.url}/#negocio` },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)
}

// Código oficial de instalación de Google Tag Manager
const gtmHead = (id) => `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');</script>`
const gtmBody = (id) => `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${id}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`

function siteSeo() {
  let isSsr = false
  return {
    name: 'site-seo',
    configResolved(c) { isSsr = !!c.build.ssr },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
      return html
        .replace(/%TITLE%/g, esc(seo.title))
        .replace(/%DESCRIPTION%/g, esc(seo.description))
        .replace(/%KEYWORDS%/g, esc(seo.keywords))
        .replace(/%OWNER%/g, esc(site.owner || site.brand))
        .replace(/%BRAND%/g, esc(site.brand))
        .replace(/%URL%/g, site.url)
        .replace('<!--gtm-head-->', () => (site.gtmId ? gtmHead(site.gtmId) : ''))
        .replace('<!--gtm-body-->', () => (site.gtmId ? gtmBody(site.gtmId) : ''))
        .replace('<!--json-ld-->', `<script type="application/ld+json">\n${structuredData()}\n</script>`)
      },
    },
    generateBundle() {
      if (isSsr) return
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n` })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${site.url}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), siteSeo()],
})
