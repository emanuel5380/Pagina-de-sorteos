import { site, waLink } from '../config'
import RifaPhone from './RifaPhone'

// Rifa de ejemplo que se puede tocar: compra simulada completa
function RifaPreview() {
  return (
    <figure>
      <RifaPhone className="hero-phone mx-auto" />
      <figcaption className="mt-4 text-center text-[14px] text-ink-soft">Toca el celular y haz una compra de ejemplo</figcaption>
    </figure>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="pb-20 pt-28 lg:pb-28 lg:pt-36">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="display text-[clamp(3.2rem,8vw,6.4rem)] leading-[0.9]">
            Tu página de rifas, <span className="text-brand">lista para vender en grande.</span>
          </h1>

          <p className="lead mt-7 max-w-xl">
            Páginas web para rifas online en {site.countryName}, de hasta 6 cifras, que no se caen con miles de compras, y una
            pasarela que conoce el negocio de las rifas. Tus compradores pagan desde el celular y tú controlas cada venta desde tu panel.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-brand">Hablar por WhatsApp</a>
            <a href="#demo" className="link text-[15px]">Probar la demo</a>
          </div>

          <p className="mt-6 text-[15px] text-ink-soft">
            Desde <strong className="font-semibold text-ink">$990.000 + $99.000 al mes</strong> para rifas de hasta 4 cifras.{' '}
            <a href="#planes" className="link">Ver planes y precios</a>
          </p>

          <p className="mt-10 max-w-xl border-t border-ink/15 pt-5 text-[14px] text-ink-mute">
            Hecho en {site.city}. El plan Esencial queda listo en {site.deliveryDays} días hábiles, con tu marca y en tu propio dominio.
          </p>
        </div>

        <div className="lg:col-span-5">
          <RifaPreview />
        </div>
      </div>
    </section>
  )
}
