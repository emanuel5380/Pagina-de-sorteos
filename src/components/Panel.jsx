import { useState } from 'react'
import SectionHead from './SectionHead'

// Capturas de la muestra de diseño del panel, con datos inventados. Están en public/panel.
const SCREENS = [
  { id: 'crear', label: 'Crear una rifa', text: 'Pones el título, el premio, cuántos números y el precio. Tocas Publicar y ya tienes el enlace para compartir.', alt: 'Formulario para crear una rifa con título, premio, cantidad de números y precio' },
  { id: 'rifas', label: 'Ver cómo van', text: 'Cada rifa muestra cuánto ha vendido, cuántos números quedan y cuánta plata ha entrado.', alt: 'Lista de rifas con su porcentaje vendido y el total de ventas' },
  { id: 'pedidos', label: 'Manejar los pedidos', text: 'Buscas por nombre, celular o número. Ves quién pagó, quién falta y qué reservas se vencieron.', alt: 'Lista de pedidos con comprador, rifa, estado del pago y total' },
  { id: 'estadisticas', label: 'Saber qué funciona', text: 'Tus mejores días, tus mejores compradores y qué rifa te deja más, sin hacer cuentas a mano.', alt: 'Estadísticas de ventas, pedidos pagados, números vendidos y compra promedio' },
]

export default function Panel() {
  const [on, setOn] = useState('crear')

  return (
    <section id="panel" className="bg-canvas-2 py-20 lg:py-28" aria-labelledby="panel-titulo">
      <div className="wrap">
        <SectionHead id="panel-titulo" title="Creas tu rifa en minutos, sin llamar a nadie.">
          Este es el panel que vas a manejar. Funciona igual en el celular y en el computador.
        </SectionHead>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="border-b border-ink/15 lg:col-span-4">
            {SCREENS.map((s) => (
              <div key={s.id} className="border-t border-ink/15">
                <button type="button" onClick={() => setOn(s.id)} aria-pressed={on === s.id}
                  className={`w-full py-3.5 text-left text-[18px] font-semibold transition-colors ${on === s.id ? 'text-brand-dark' : 'hover:text-brand-dark'}`}>
                  {s.label}
                </button>
                <p className={`pb-5 text-[15px] leading-relaxed text-ink-soft ${on === s.id ? '' : 'hidden'}`}>{s.text}</p>
              </div>
            ))}
          </div>

          <figure className="lg:col-span-8">
            {SCREENS.map((s) => (
              <picture key={s.id} className={on === s.id ? 'block' : 'hidden'}>
                <source media="(max-width: 639px)" srcSet={`/panel/${s.id}-celular.webp`} width="750" height="1280" />
                <img src={`/panel/${s.id}.webp`} width="1860" height="1155" alt={s.alt} loading="lazy" decoding="async"
                  className="mx-auto h-auto w-full max-w-[300px] rounded-[22px] shadow-lift sm:max-w-none sm:rounded-xl" />
              </picture>
            ))}
            <figcaption className="mt-4 text-center text-[13px] text-ink-soft lg:text-right">Pantallas del panel con datos de ejemplo.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
