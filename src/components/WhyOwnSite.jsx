// Contraste: así se vende hoy por WhatsApp (captura de chat de ejemplo)
const chat = [
  ['in', 'Buenas, ¿me separa el 23 y el 45?', '9:12 p. m.'],
  ['out', 'El 23 ya se vendió, ¿le sirve el 24?', '9:20 p. m.'],
  ['in', 'Ya le mandé el pantallazo de Nequi', '9:21 p. m.'],
  ['in', '¿Al fin cuáles números me tocaron?', '10:47 p. m.'],
  ['in', 'Me confirma porfa', '11:03 p. m.'],
]

export default function WhyOwnSite() {
  return (
    <section className="border-t border-ink/10 py-20 lg:py-24" aria-labelledby="por-que">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <h2 id="por-que" className="h2">Vender rifas por WhatsApp funciona, hasta que se llena el chat.</h2>
          <p className="lead mt-6">
            Separas números, revisas pantallazos uno por uno y a las 11 de la noche sigues anotando en el cuaderno quién pagó.
          </p>
          <p className="lead mt-4">
            Con tu propia página, el comprador elige sus números y paga en línea. Cada venta queda registrada y los números
            vendidos se bloquean solos, así nunca se repiten y ya no tienes que llevar la cuenta tú mismo.
          </p>
        </div>

        <figure className="lg:col-span-5 lg:col-start-8">
          <div className="rounded-xl bg-[#EFE7DC] p-4 sm:p-5">
            <ul className="space-y-2">
              {chat.map(([who, t, h], i) => (
                <li key={i} className={`flex ${who === 'out' ? 'justify-end' : ''}`}>
                  <span className={`max-w-[85%] rounded-lg px-3 py-2 text-[14px] shadow-[0_1px_0_rgba(0,0,0,.08)] ${who === 'out' ? 'bg-[#D9FDD3]' : 'bg-white'}`}>
                    {t}<span className="ml-3 align-bottom text-[10px] text-ink-mute">{h}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className="mt-3 text-[13px] text-ink-mute">Un martes cualquiera vendiendo una rifa por chat.</figcaption>
        </figure>
      </div>
    </section>
  )
}
