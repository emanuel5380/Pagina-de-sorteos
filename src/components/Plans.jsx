import { Check } from 'lucide-react'
import { plans, compare } from '../data'
import { waLink } from '../config'
import SectionHead from './SectionHead'

export default function Plans() {
  return (
    <section id="planes" className="py-20 lg:py-28" aria-labelledby="planes-titulo">
      <div className="wrap">
        <SectionHead id="planes-titulo" title="Planes para tu página de rifas.">
          Precios claros. Pagas una implementación única y una mensualidad que incluye hosting, seguridad, soporte y actualizaciones.
        </SectionHead>

        <div className="mt-14 grid border-t-2 border-ink lg:grid-cols-3">
          {plans.map((p, i) => {
            const dark = p.featured
            return (
              <article key={p.name}
                className={`flex flex-col px-0 py-8 sm:px-8 ${dark ? 'bg-ink px-6 text-white' : ''} ${i > 0 && !dark ? 'border-t border-ink/15 lg:border-l lg:border-t-0' : ''}`}>
                <p className={`text-[13px] font-semibold ${dark ? 'text-gold' : 'text-ink-mute'}`}>{p.tag}</p>
                <h3 className="display mt-2 text-[34px] leading-none">{p.name}</h3>

                <div className={`mt-5 border-b pb-5 ${dark ? 'border-white/15' : 'border-ink/15'}`}>
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="display text-[30px] leading-none tabular-nums">{p.price}</span>
                    <span className={`text-[14px] ${dark ? 'text-white/60' : 'text-ink-mute'}`}>{p.unit}</span>
                  </p>
                  <p className={`mt-2 ${p.extra.startsWith('+') ? `text-[15px] font-semibold ${dark ? 'text-white/90' : 'text-ink'}` : `text-[13px] leading-snug ${dark ? 'text-white/60' : 'text-ink-mute'}`}`}>{p.extra}</p>
                </div>

                <p className={`mt-5 text-[15px] leading-relaxed ${dark ? 'text-white/70' : 'text-ink-soft'}`}>{p.desc}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {p.items.map((it) => (
                    <li key={it} className={`flex gap-2.5 text-[15px] ${dark ? 'text-white/90' : 'text-ink-soft'}`}>
                      <Check size={16} strokeWidth={2.5} className={`mt-1 flex-shrink-0 ${dark ? 'text-gold' : 'text-brand'}`} /> {it}
                    </li>
                  ))}
                </ul>
                {p.footnote && <p className={`mt-6 text-[13px] ${dark ? 'text-white/60' : 'text-ink-mute'}`}>{p.footnote}</p>}
                <a href={waLink(`Hola, me interesa el plan ${p.name} para mi página de rifas.`)} target="_blank" rel="noopener noreferrer"
                  className={`mt-8 w-full ${dark ? 'btn-brand' : 'btn-ghost'}`}>
                  {p.cta}
                </a>
              </article>
            )
          })}
        </div>
        <div className="mt-14 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
            <caption className="mb-4 text-left text-[18px] font-semibold">Compara los planes</caption>
            <thead>
              <tr className="border-b-2 border-ink">
                <th scope="col" className="py-3 pr-4 font-medium text-ink-mute"><span className="sr-only">Característica</span></th>
                {plans.map((p) => <th key={p.name} scope="col" className="py-3 pr-4 font-semibold">{p.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {compare.map(([label, ...vals]) => (
                <tr key={label} className="border-b border-ink/15">
                  <th scope="row" className="py-3 pr-4 font-medium text-ink-mute">{label}</th>
                  {vals.map((v, i) => <td key={i} className={`py-3 pr-4 ${v === '—' ? 'text-ink/30' : 'text-ink'}`}>{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-8 text-[14px] text-ink-mute">La cuenta de la pasarela queda a tu nombre. Tú recibes la plata directo; yo nunca la toco.</p>
      </div>
    </section>
  )
}
