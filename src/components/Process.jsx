import { waLink } from '../config'

// Cierre corto después de los planes: qué hacemos nosotros y qué hace el cliente.
export default function Process() {
  return (
    <section id="proceso" className="bg-ink py-20 text-white lg:py-28" aria-labelledby="proceso-titulo">
      <div className="wrap grid gap-9 lg:grid-cols-12 lg:items-end">
        <h2 id="proceso-titulo" className="display text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.9] lg:col-span-8">
          Nosotros la montamos. <span className="block text-gold">Tú vendes.</span>
        </h2>
        <div className="lg:col-span-4">
          <p className="text-[17px] leading-relaxed text-white/80">
            Diseñamos tu página, conectamos los pagos y te enseñamos a manejar el panel. Después del lanzamiento, nuestro soporte sigue contigo.
          </p>
          <a href={waLink('Hola, quiero que monten mi página de rifas.')} target="_blank" rel="noopener noreferrer" className="btn-brand mt-7">
            Empezar mi página
          </a>
        </div>
      </div>
    </section>
  )
}
