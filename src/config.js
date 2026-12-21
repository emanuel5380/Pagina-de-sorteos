// ─────────────────────────────────────────────────────────────
//  CONFIGURACIÓN DEL SITIO — edita SOLO este archivo con tus datos.
//  Todo lo demás (SEO, Schema, sitemap, botones de WhatsApp) se
//  genera automáticamente a partir de aquí.
// ─────────────────────────────────────────────────────────────
export const site = {
  // Nombre de tu marca / estudio
  brand: 'RifaWeb Pro',
  // Tu nombre como desarrollador (solo para el Schema). Déjalo '' para no mostrarlo.
  owner: '',
  // Dominio final SIN barra al final
  url: 'https://www.rifawebpro.com',
  // WhatsApp en formato internacional sin "+" ni espacios
  whatsapp: '573053294354',
  // Teléfono para mostrar
  phoneDisplay: '+57 305 329 4354',
  city: 'Medellín',
  region: 'Antioquia',
  country: 'CO',
  countryName: 'Colombia',
  // Días hábiles de entrega para el plan básico
  deliveryDays: '5 a 10',
  // Contenedor de Google Tag Manager (deja '' para no medir visitas)
  gtmId: 'GTM-TF78MW4Z',
  // Redes (deja '' si no tienes)
  instagram: '',
  facebook: '',
  tiktok: '',
}

export const waLink = (text = 'Hola, quiero cotizar una página web para mis rifas.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

export const seo = {
  title: 'Diseño de Páginas Web para Rifas y Sorteos Online en Colombia | ' + site.brand,
  description:
    'Páginas web para rifas de hasta 6 cifras que no se caen con miles de compras. Números al azar o a elección, pagos por PSE con una pasarela que acepta rifas y panel administrativo. Planes desde $990.000.',
  keywords:
    'página web para rifas, diseño de páginas web de rifas, páginas web para rifas y sorteos, software para rifas online, plataforma de rifas, crear página de rifas, rifas online Colombia, vender rifas por internet, rifas con Nequi, rifas con PSE, rifas al azar, rifas con números aleatorios, rifas de 4 cifras, rifas de 5 cifras, rifas de 6 cifras, pasarela de pagos para rifas, página de sorteos, desarrollador de páginas de rifas, rifas Medellín',
}
