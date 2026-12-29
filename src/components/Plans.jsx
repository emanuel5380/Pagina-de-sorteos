import { plans } from '../data'
import { waLink } from '../config'
import SectionHead from './SectionHead'

// Cada plan es una boleta: a la izquierda el talonario con los números que alcanza, a la derecha el detalle.
const LOOK = {
  Esencial: { stub: 'bg-gold text-ink', body: 'bg-white', soft: 'text-ink-soft', button: 'btn-dark' },
  Profesional: { stub: 'bg-brand text-white', body: 'bg-ink text-white', soft: 'text-white/75', button: 'btn-brand' },
  Empresarial: { stub: 'bg-ink text-white', body: 'bg-white', soft: 'text-ink-soft', button: 'btn-dark' },
}

function Ticket({ plan }) {
  const look = LOOK[plan.name]
  return (
    <article className={`ticket grid overflow-hidden rounded-[22px] lg:grid-cols-[250px_1fr] ${look.body}`}>
      <div className={`ticket-stub flex items-end justify-between gap-4 px-6 py-5 lg:flex-col lg:items-start lg:px-8 lg:py-9 ${look.stub}`}>
        <p className="display text-[34px] leading-[0.88] tabular-nums lg:text-[64px]" aria-hidden="true">{plan.range[0]}<br />{plan.range[1]}</p>
        <p className="text-right text-[14px] font-semibold leading-snug lg:text-left lg:text-[15px]">{plan.size}</p>
      </div>

      <div className="grid gap-8 px-6 py-8 lg:grid-cols-[270px_1fr] lg:gap-12 lg:px-10 lg:py-9">
        <div className="flex flex-col items-start">
          <h3 className="display text-[30px] leading-none">{plan.name}</h3>
          {plan.featured && <p className="mt-1.5 text-[14px] font-semibold text-gold">El que recomendamos</p>}
          <p className="mt-4 leading-none">
            {plan.from && <span className={`mb-1.5 block text-[14px] ${look.soft}`}>Desde</span>}
            <span className="display text-[50px] leading-none tabular-nums">{plan.price}</span>
            <span className={`ml-2 text-[15px] ${look.soft}`}>al mes</span>
          </p>
          <p className={`mt-2.5 text-[15px] ${look.soft}`}>{plan.extra}</p>
          {plan.apart && <p className="mt-2 text-[15px] font-semibold leading-snug lg:mb-7">{plan.apart}</p>}
          <a href={waLink(`Hola, me interesa el plan ${plan.name} para mi página de rifas.`)} target="_blank" rel="noopener noreferrer"
            className={`mt-7 w-full lg:mt-auto lg:w-auto ${look.button}`}>
            {plan.cta}
          </a>
        </div>
        <div>
          <p className="text-[17px] font-semibold leading-snug">{plan.desc}</p>
          <ul className={`mt-5 grid gap-x-10 gap-y-3 text-[15px] leading-snug sm:grid-cols-2 ${look.soft}`}>
            {plan.items.map((it) => <li key={it}>{it}</li>)}
          </ul>
        </div>
      </div>
    </article>
  )
}

export default function Plans() {
  return (
    <section id="planes" className="py-20 lg:py-28" aria-labelledby="planes-titulo">
      <div className="wrap">
        <SectionHead id="planes-titulo" title="Planes para tu página de rifas.">
          Una instalación única y una mensualidad fija, sin comisión por venta.
        </SectionHead>
        <div className="mt-12 space-y-4 lg:mt-14 lg:space-y-5">
          {plans.map((p) => <Ticket key={p.name} plan={p} />)}
        </div>
        <p className="mt-7 max-w-2xl text-[14px] text-ink-mute">La plata llega directo a tus cuentas; nosotros nunca la tocamos. La pasarela queda a tu nombre y cobra aparte su tarifa por cada pago.</p>
      </div>
    </section>
  )
}
