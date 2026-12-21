import { site, waLink } from '../config'

export default function CTA() {
  return (
    <section className="bg-brand py-20 text-white lg:py-24" aria-labelledby="cta-titulo">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-end">
        <h2 id="cta-titulo" className="display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.9] lg:col-span-8">
          ¿Hacemos tu próxima rifa por internet?
        </h2>
        <div className="lg:col-span-4">
          <p className="text-[17px] leading-relaxed text-white/85">
            Cuéntame tu idea por WhatsApp. Te respondo en menos de 24 horas y en pocos días estás vendiendo.
          </p>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-white text-ink hover:bg-gold">Cotizar por WhatsApp</a>
        </div>
      </div>
    </section>
  )
}
