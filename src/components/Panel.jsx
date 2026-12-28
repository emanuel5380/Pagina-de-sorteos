import { useEffect, useState } from 'react'
import useStage from '../useStage'

// Recorrido con pantallas reales de la plataforma (datos inventados). Las imágenes están en public/panel.
// El tamaño y el efecto están en index.css (.panel-*).
const STEPS = [
  { id: 'crear', title: 'Creas la rifa en minutos.', text: 'Título, premio, cantidad de números y precio. Tocas Publicar y sale a la venta.', alt: 'Panel: formulario para crear una rifa' },
  { id: 'tienda', title: 'Así la ven tus compradores.', text: 'Tus fotos en grande, los paquetes con descuento y el botón de comprar a la mano.', alt: 'Página de la rifa de un Mazda 2 con su foto, los paquetes de números y el botón de comprar' },
  { id: 'pedidos', title: 'Cada venta te llega ordenada.', text: 'Quién compró, cuántos números lleva, si ya pagó y quién falta por confirmar.', alt: 'Panel: lista de pedidos con comprador, estado del pago y total' },
  { id: 'estadisticas', title: 'Y sabes cuánto vendes.', text: 'Tus ventas de cada día, la compra promedio y tus mejores compradores.', alt: 'Panel: estadísticas con ventas, pedidos pagados y números vendidos' },
]

export default function Panel() {
  const [step, setStep] = useState(0)
  const [ready, setReady] = useState(false) // las demás pantallas se piden cuando la página ya cargó
  const [track, stage] = useStage(STEPS.length, (pos) => setStep(Math.min(STEPS.length - 1, Math.floor(pos))))

  useEffect(() => {
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setReady(true); near.disconnect() } }, { rootMargin: '1200px' })
    near.observe(track.current)
    return () => near.disconnect()
  }, [track])

  return (
    <section id="panel" className="overflow-clip bg-gold" aria-label="Así funciona la plataforma por dentro">
      <div ref={track} className="panel-track">
        <div ref={stage} className="panel-stage wrap">
          <div className="panel-steps">
            {STEPS.map((s, i) => (
              <div key={s.id} data-on={i === step} className="panel-step lg:flex lg:items-end lg:justify-between lg:gap-10">
                <h2 className="display text-[34px] leading-[0.92] lg:flex-shrink-0 lg:text-[clamp(2.8rem,4.2vw,3.6rem)]">{s.title}</h2>
                <p className="mt-2 text-[15px] leading-normal lg:mt-0 lg:max-w-[330px]">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="panel-frame relative overflow-hidden rounded-[22px] border-[6px] border-ink bg-ink shadow-lift lg:rounded-[20px]">
            {STEPS.map((s, i) => (i === 0 || ready) && (
              <picture key={s.id} aria-hidden={i !== step}
                className={`absolute inset-0 transition-transform duration-700 ease-out motion-reduce:transition-none ${i <= step ? '' : 'translate-x-full'}`}>
                <source media="(max-width: 767px)" srcSet={`/panel/${s.id}-cel.webp`} />
                <img src={`/panel/${s.id}-pc.webp`} alt={s.alt} width="1664" height="960" loading={i === 0 ? 'lazy' : 'eager'} decoding="async" className="h-full w-full object-cover object-top" />
              </picture>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
