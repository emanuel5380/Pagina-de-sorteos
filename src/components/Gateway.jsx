// Segundo dolor: la pasarela que congela la cuenta en plena venta
export default function Gateway() {
  return (
    <section className="bg-canvas-2 py-20 lg:py-24" aria-labelledby="pasarela-titulo">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
        <figure className="order-2 lg:order-1 lg:col-span-5">
          <div className="rounded-xl bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-ink/10 pb-3 text-[12px] text-ink-mute">
              <span>Notificación de tu pasarela</span>
              <span>Sáb 8:47 p. m.</span>
            </div>
            <p className="mt-4 text-[16px] font-semibold">Tu cuenta fue suspendida de forma preventiva</p>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
              Detectamos actividad que no corresponde a tu categoría comercial. Los fondos quedan retenidos mientras
              revisamos tu caso. Este proceso puede tardar hasta 30 días hábiles.
            </p>
            <div className="mt-4 flex justify-between border-t border-ink/10 pt-3 text-[13px]">
              <span className="text-ink-mute">Saldo retenido</span>
              <span className="num text-brand">$18.460.000</span>
            </div>
          </div>
          <figcaption className="mt-3 text-[13px] text-ink-soft">Ilustración. Lo que le llega a muchos riferos un sábado en la noche.</figcaption>
        </figure>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <h2 id="pasarela-titulo" className="h2">¿Te congelaron la pasarela en plena venta?</h2>
          <p className="lead mt-6">
            Muchas pasarelas comerciales tratan las rifas como riesgo alto y congelan la cuenta cuando detectan la actividad,
            a veces con la plata adentro.
          </p>
          <p className="lead mt-4">
            Trabajo con una pasarela que conoce el negocio: tu cuenta se aprueba sabiendo lo que vendes, y la
            plata llega directo a tu cuenta.
          </p>
          <a href="#planes" className="link mt-8 inline-block text-[16px]">Ver planes y precios</a>
        </div>
      </div>
    </section>
  )
}
