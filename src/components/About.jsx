import { site, waLink } from '../config'

export default function About() {
  return (
    <section id="sobre-mi" className="py-20 lg:py-28" aria-labelledby="sobre-titulo">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <h2 id="sobre-titulo" className="h2 lg:col-span-6">No te vendo una plantilla. Te construyo la herramienta con la que vas a vender tus rifas.</h2>
        <div className="lg:col-span-5 lg:col-start-8">
          <div className="space-y-4 text-[17px] leading-relaxed text-ink-soft">
            <p>
              Soy desarrollador web en {site.city} y hago plataformas de rifas y sorteos para emprendedores,
              fundaciones y empresas de toda {site.countryName}.
            </p>
            <p>
              Hablas directamente conmigo, sin intermediarios. Te explico cada paso sin palabras técnicas y sigo pendiente
              después del lanzamiento. Las páginas que entrego están hechas primero para el celular, cargan rápido y usan
              pasarelas de pago certificadas.
            </p>
          </div>
          <a href={waLink('Hola, quiero hablar sobre una página de rifas.')} target="_blank" rel="noopener noreferrer" className="link mt-8 inline-block text-[16px]">
            Escríbeme por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
