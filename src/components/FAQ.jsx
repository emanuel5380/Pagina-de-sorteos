import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faqs } from '../data'
import { waLink } from '../config'
import SectionHead from './SectionHead'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="preguntas" className="border-t border-ink/10 py-20 lg:py-28" aria-labelledby="faq-titulo">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
          <SectionHead id="faq-titulo" title="Preguntas sobre páginas web de rifas." />
          <p className="mt-6 text-[15px] text-ink-mute">¿Otra duda? <a href={waLink('Hola, tengo una pregunta sobre las páginas de rifas.')} target="_blank" rel="noopener noreferrer" className="link text-ink">Escríbeme por WhatsApp</a></p>        </div>

        <div className="border-b border-ink/15 lg:col-span-7 lg:col-start-6">
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i
            return (
              <div key={q} className="border-t border-ink/15">
                <h3>
                  <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left">
                    <span className="text-[16px] font-semibold leading-snug">{q}</span>
                    <Plus size={20} className={`flex-shrink-0 transition-transform duration-200 ease-out ${isOpen ? 'rotate-45 text-brand' : ''}`} />
                  </button>
                </h3>
                {/* El texto siempre está en el HTML (bueno para SEO); solo se oculta visualmente */}
                <div id={`faq-${i}`} className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <p className="overflow-hidden text-[15px] leading-relaxed text-ink-soft"><span className="block pb-6 pr-8">{a}</span></p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
