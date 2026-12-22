import { Car } from 'lucide-react'
import { site, waLink } from '../config'

// Así se ve una rifa en el celular del comprador (ejemplo)
function RifaPreview() {
  return (
    <figure className="mx-auto w-full max-w-[340px]">
      <div className="rounded-[30px] bg-ink p-2.5 shadow-lift">
        <div className="overflow-hidden rounded-[22px] bg-white">
          <p className="bg-gold px-4 py-1.5 text-center text-[12px] font-semibold text-ink">Ejemplo · No es una rifa real</p>
          <div className="relative bg-brand px-5 pb-5 pt-6 text-white">
            <Car size={70} strokeWidth={1.3} className="absolute right-4 top-6 text-white/85" aria-hidden="true" />
            <p className="text-[12px] font-medium text-white">Premio mayor</p>
            <p className="display mt-1 text-[34px] leading-[0.9]">Camioneta<br />+ moto 0 km</p>
            <p className="mt-3 text-[12px] text-white">Juega el 27 de diciembre con la Lotería de Medellín</p>
          </div>
          <div className="p-5">
            <div className="flex justify-between text-[12px]"><span className="text-ink-mute">68.420 de 100.000 vendidos</span><span className="num">68%</span></div>
            <div className="mt-1.5 h-1.5 rounded-full bg-canvas-2"><div className="h-full w-[68%] rounded-full bg-ink" /></div>
            <p className="mt-5 text-[13px] font-medium">¿Cuántos números quieres?</p>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {[['1', '5.000'], ['3', '14.000'], ['5', '22.000'], ['10', '40.000']].map(([q, p]) => (
                <div key={q} className={`rounded-md border py-2 text-center ${q === '3' ? 'border-ink bg-ink text-white' : 'border-ink/15'}`}>
                  <p className="text-[16px] font-semibold leading-none">{q}</p>
                  <p className={`mt-1 text-[12px] ${q === '3' ? 'text-white/70' : 'text-ink-mute'}`}>${p}</p>
                </div>
              ))}
            </div>
            <span className="mt-4 block rounded-full bg-brand py-3 text-center text-[14px] font-semibold text-white">Pagar $14.000</span>
            <p className="mt-2.5 text-center text-[12px] text-ink-mute">Pago seguro por PSE. Tus números llegan al azar.</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-[13px] text-ink-mute">Así ven tus compradores una rifa en el celular</figcaption>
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
