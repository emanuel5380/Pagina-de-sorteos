import { features } from '../data'
import SectionHead from './SectionHead'

// Lista de funciones en filas: nombre a la izquierda, explicación a la derecha
export default function Features() {
  return (
    <section id="funciones" className="py-20 lg:py-28" aria-labelledby="funciones-titulo">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
          <SectionHead id="funciones-titulo" title="Lo que trae tu página de rifas.">
            Lo configuras una vez y la página vende, cobra, asigna los números y le avisa al comprador.
          </SectionHead>
        </div>

        <dl className="lg:col-span-7 lg:col-start-6">
          {features.map(({ title, text, plan }) => (
            <div key={title} className="grid gap-2 border-t border-ink/15 py-6 sm:grid-cols-[200px_1fr] sm:gap-8">
              <dt className="text-[17px] font-semibold">
                {title}
                {plan && <span className="mt-1 block text-[12px] font-medium text-brand-dark">{plan}</span>}
              </dt>
              <dd className="text-[15px] leading-relaxed text-ink-soft">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
