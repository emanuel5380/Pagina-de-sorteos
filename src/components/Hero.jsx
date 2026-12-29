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
    <section id="inicio" className="pb-20 pt-28 lg:pb-28 lg:pt-28">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="display text-[clamp(3.2rem,6.7vw,5.5rem)] leading-[0.9]">
            Tu página de rifas, <span className="text-brand">lista para vender en grande.</span>
          </h1>

          <p className="lead mt-7 max-w-xl">
            Páginas web para rifas online en {site.countryName}, de 100 números hasta un millón. Creas cada rifa en minutos desde tu
            propio panel, vendes con tu marca y recibes la plata directo en tus cuentas.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-brand">Hablar por WhatsApp</a>
            <a href="#demo" className="link text-[15px]">Probar la demo</a>
          </div>

          {/* Boleta del 0%: mismo estilo que los planes */}
          <div className="mt-9 flex max-w-xl overflow-hidden rounded-[20px] bg-white">
            <p className="ticket-stub ticket-side display flex flex-shrink-0 items-center bg-gold px-5 text-[58px] leading-none sm:px-7 sm:text-[84px]">0%</p>
            <div className="py-5 pl-6 pr-5 sm:py-6 sm:pl-8">
              <p className="display text-[25px] leading-[0.95] sm:text-[32px]">de comisión por tus ventas</p>
              <p className="mt-2.5 text-[15px] leading-snug text-ink-soft">
                Desde <strong className="font-semibold text-ink">$199.000 al mes</strong> más $990.000 de instalación.{' '}
                <a href="#planes" className="link whitespace-nowrap">Ver planes</a>
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-xl text-[14px] text-ink-mute">
            El plan Esencial queda listo en {site.deliveryDays} días hábiles, con tu marca y en tu propio dominio.
          </p>
        </div>

        <div className="lg:col-span-5">
          <RifaPreview />
        </div>
      </div>
    </section>
  )
}
