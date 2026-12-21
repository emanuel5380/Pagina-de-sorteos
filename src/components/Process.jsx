import { steps } from '../data'
import SectionHead from './SectionHead'

export default function Process() {
  return (
    <section id="proceso" className="bg-canvas-2 py-20 lg:py-24" aria-labelledby="proceso-titulo">
      <div className="wrap">
        <SectionHead id="proceso-titulo" title="Cómo trabajo contigo." />
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="display text-[64px] leading-none text-brand">{i + 1}</span>
              <h3 className="mt-3 text-[18px] font-semibold">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
