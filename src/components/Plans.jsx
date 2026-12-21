import { Check } from 'lucide-react'
import { plans } from '../data'
import { site, waLink } from '../config'
import SectionHead from './SectionHead'

export default function Plans() {
  return (
    <section id="planes" className="py-20 lg:py-28" aria-labelledby="planes-titulo">
      <div className="wrap">
        <SectionHead id="planes-titulo" title="Planes para tu página de rifas.">
          Los tres incluyen diseño con tu marca, versión para celular, SEO y capacitación. El precio depende de lo que necesites;
          te envío el valor exacto por WhatsApp.
        </SectionHead>

        <div className="mt-14 grid border-t-2 border-ink lg:grid-cols-3">
          {plans.map((p, i) => {
            const dark = p.featured
            return (
              <article key={p.name}
                className={`flex flex-col px-0 py-8 sm:px-8 ${dark ? 'bg-ink px-6 text-white' : ''} ${i > 0 && !dark ? 'border-t border-ink/15 lg:border-l lg:border-t-0' : ''}`}>
                <p className={`text-[13px] font-semibold ${dark ? 'text-gold' : 'text-ink-mute'}`}>{p.tag}</p>
                <h3 className="display mt-2 text-[34px] leading-none">{p.name}</h3>
                <p className={`mt-3 text-[15px] leading-relaxed ${dark ? 'text-white/70' : 'text-ink-soft'}`}>{p.desc}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {p.items.map((it) => (
                    <li key={it} className={`flex gap-2.5 text-[15px] ${dark ? 'text-white/90' : 'text-ink-soft'}`}>
                      <Check size={16} strokeWidth={2.5} className={`mt-1 flex-shrink-0 ${dark ? 'text-gold' : 'text-brand'}`} /> {it}
                    </li>
                  ))}
                </ul>
                <a href={waLink(`Hola, me interesa el plan "${p.name}" para mi página de rifas.`)} target="_blank" rel="noopener noreferrer"
                  className={`mt-8 w-full ${dark ? 'btn-brand' : 'btn-ghost'}`}>
                  {p.cta}
                </a>
              </article>
            )
          })}
        </div>
        <p className="mt-8 text-[14px] text-ink-mute">El plan de pago manual queda listo en {site.deliveryDays} días hábiles. La cuenta de la pasarela queda a tu nombre. Sin mensualidades sorpresa.</p>
      </div>
    </section>
  )
}
