import CreatePhone from './CreatePhone'

export default function Panel() {
  return (
    <section id="panel" className="bg-canvas-2 py-20 lg:py-28" aria-labelledby="panel-titulo">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:order-2 lg:col-span-6 lg:col-start-7">
          <h2 id="panel-titulo" className="display text-[clamp(2.8rem,6vw,5rem)] leading-[0.9]">Crea tu rifa en minutos, desde el celular.</h2>
          <p className="lead mt-6 max-w-md">
            Premio, cantidad de números y precio. La publicas, compartes el enlace y ves entrar cada venta desde tu panel.
          </p>
        </div>
        <figure className="lg:order-1 lg:col-span-5">
          <CreatePhone className="hero-phone mx-auto" />
          <figcaption className="mt-4 text-center text-[14px] text-ink-soft">Toca el celular y crea una de ejemplo</figcaption>
        </figure>
      </div>
    </section>
  )
}
