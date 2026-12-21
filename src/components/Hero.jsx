import { Bike } from 'lucide-react'
import { site, waLink } from '../config'

// Así se ve una rifa en el celular del comprador (ejemplo)
function RifaPreview() {
  return (
    <figure className="mx-auto w-full max-w-[340px]">
      <div className="rounded-[30px] bg-ink p-2.5 shadow-lift">
        <div className="overflow-hidden rounded-[22px] bg-white">
          <div className="relative bg-brand px-5 pb-5 pt-8 text-white">
            <Bike size={70} strokeWidth={1.3} className="absolute right-4 top-6 text-white/85" aria-hidden="true" />
            <p className="text-[12px] font-medium text-white/80">Premio mayor</p>
            <p className="display mt-1 text-[34px] leading-[0.9]">Moto 0 km<br />+ SOAT</p>
            <p className="mt-3 text-[12px] text-white/80">Juega el 27 de diciembre con la Lotería de Medellín</p>
          </div>
          <div className="p-5">
            <div className="flex justify-between text-[12px]"><span className="text-ink-mute">6.842 de 10.000 vendidos</span><span className="num">68%</span></div>
            <div className="mt-1.5 h-1.5 rounded-full bg-canvas-2"><div className="h-full w-[68%] rounded-full bg-ink" /></div>
            <p className="mt-5 text-[13px] font-medium">¿Cuántos números quieres?</p>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {[['1', '5.000'], ['3', '14.000'], ['5', '22.000'], ['10', '40.000']].map(([q, p]) => (
                <div key={q} className={`rounded-md border py-2 text-center ${q === '3' ? 'border-ink bg-ink text-white' : 'border-ink/15'}`}>
                  <p className="text-[16px] font-semibold leading-none">{q}</p>
                  <p className={`mt-1 text-[10px] ${q === '3' ? 'text-white/70' : 'text-ink-mute'}`}>${p}</p>
                </div>
              ))}
            </div>
            <span className="mt-4 block rounded-full bg-brand py-3 text-center text-[14px] font-semibold text-white">Pagar $14.000</span>
            <p className="mt-2.5 text-center text-[11px] text-ink-mute">Pago seguro por PSE. Tus números llegan al azar.</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-[13px] text-ink-mute">Ejemplo de una rifa vista desde el celular</figcaption>
    </figure>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="pb-20 pt-28 lg:pb-28 lg:pt-36">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="display text-[clamp(3.2rem,8vw,6.4rem)] leading-[0.9]">
            Tu propia página web de rifas, <span className="text-brand">lista para vender.</span>
          </h1>

          <p className="lead mt-7 max-w-xl">
            Hago páginas de rifas para emprendedores y fundaciones en {site.countryName}. Tus clientes compran desde el celular,
            reciben sus números al azar o escogen los suyos, y pagan por PSE o con transferencia a Nequi. Tú ves las ventas desde tu panel.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-brand">Cotizar por WhatsApp</a>
            <a href="#demo" className="link text-[15px]">Probar la demo</a>
          </div>

          <p className="mt-10 max-w-xl border-t border-ink/15 pt-5 text-[14px] text-ink-mute">
            Hecho en {site.city}. Tu página queda lista en {site.deliveryDays} días hábiles, con precio cerrado y en tu propio dominio.
          </p>
        </div>

        <div className="lg:col-span-5">
          <RifaPreview />
        </div>
      </div>
    </section>
  )
}
