import { useEffect, useRef } from 'react'

// Celular con pantallas que se deslizan. Lo usan la compra del inicio y la creación de la rifa.
export const fmt = (n) => '$' + n.toLocaleString('es-CO')
export const phoneBtn = 'block w-full rounded-[12px] py-3 text-center text-[13px] font-semibold transition-[transform,background-color] duration-150 ease-out active:scale-[0.97]'
export const pop = 'transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none'

export default function Phone({ step, views, label, className = '' }) {
  const screens = useRef([])
  const last = useRef(step)

  // Al cambiar de pantalla, el foco del teclado pasa a la pantalla nueva
  useEffect(() => {
    if (last.current !== step) screens.current[step]?.focus({ preventScroll: true })
    last.current = step
  }, [step])

  return (
    <div role="group" aria-label={label} className={`rounded-[30px] bg-ink p-2 shadow-lift ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[23px] bg-ink">
        {views.map((view, i) => (
          <div key={i} ref={(el) => { screens.current[i] = el }} tabIndex={-1} inert={i === step ? undefined : ''}
            className={`absolute inset-0 bg-white text-ink !ring-0 transition-transform duration-500 ease-out motion-reduce:transition-none ${i <= step ? '' : 'translate-x-full'}`}>
            {view}
          </div>
        ))}
      </div>
    </div>
  )
}
