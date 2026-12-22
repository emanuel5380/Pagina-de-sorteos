import { useEffect, useRef, useState } from 'react'
import { Check, Search } from 'lucide-react'

// El problema contado al bajar: el chat se llena, la pasarela se congela y, al final, todo en orden.
// El celular se queda fijo; el comportamiento está en index.css (.flow-*).
const STEPS = [
  { title: 'Vender rifas por WhatsApp funciona, hasta que se llena el chat.', text: 'Separas números, revisas pantallazos uno por uno y a las 11 de la noche sigues anotando en el cuaderno quién pagó.' },
  { title: '¿Te congelaron la pasarela en plena venta?', text: 'Muchas pasarelas ven las rifas como riesgo alto y congelan la cuenta, a veces con la plata adentro.' },
  { title: 'Con tu propia página, todo queda en orden.', text: 'Los números vendidos se bloquean solos y, desde el plan Profesional, te ayudo a conseguir una pasarela que conoce el negocio.' },
]

const CHAT = [
  ['in', 'Buenas, ¿me separa el 23 y el 45?', '9:12'],
  ['out', 'El 23 ya se vendió, ¿le sirve el 24?', '9:20'],
  ['in', 'Ya le mandé el pantallazo de Nequi', '9:21'],
  ['in', '¿Al fin cuáles números me tocaron?', '10:47'],
  ['in', 'Me confirma porfa', '11:03'],
]
const UNREAD = [4, 11, 19, 32, 47]
const pop = 'transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none'

function Chat({ shown }) {
  return (
    <div className="flex h-full flex-col bg-[#EFE7DC]">
      <div className="flex justify-between bg-white px-4 py-3 text-[13px] font-semibold">
        <span>Chats</span><span className="tabular-nums text-brand">{UNREAD[shown - 1]} sin leer</span>
      </div>
      <ul className="space-y-1.5 p-3">
        {CHAT.map(([who, text, time], i) => (
          <li key={text} className={`flex ${who === 'out' ? 'justify-end' : ''} ${pop} ${i < shown ? '' : 'translate-y-3 opacity-0'}`}>
            <span className={`max-w-[88%] rounded-lg px-2.5 py-1.5 text-[12px] leading-snug ${who === 'out' ? 'bg-[#D9FDD3]' : 'bg-white'}`}>
              {text}<span className="ml-2 text-ink-mute">{time}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Frozen() {
  return (
    <div className="flex h-full flex-col p-4">
      <p className="flex justify-between border-b border-ink/10 pb-2.5 text-[12px] text-ink-mute"><span>Tu pasarela</span><span>Sáb 8:47 p. m.</span></p>
      <p className="mt-4 text-[17px] font-semibold leading-snug">Tu cuenta fue suspendida de forma preventiva</p>
      <p className="mt-2 text-[12px] leading-relaxed text-ink-soft">
        Detectamos actividad que no corresponde a tu categoría comercial. La revisión puede tardar hasta 30 días hábiles.
      </p>
      <div className="mt-auto rounded-lg bg-brand p-3 text-white">
        <p className="text-[12px]">Saldo retenido</p>
        <p className="mt-0.5 text-[24px] font-semibold leading-none tabular-nums">$18.460.000</p>
      </div>
    </div>
  )
}

function InOrder({ on }) {
  return (
    <div className="flex h-full flex-col p-4">
      <p className="text-[12px] text-ink-mute">Tu panel</p>
      <dl className="mt-1 text-[13px]">
        {[['Pagos por revisar', '0'], ['Números repetidos', '0']].map(([k, v]) => (
          <div key={k} className="flex justify-between border-b border-ink/10 py-2.5"><dt>{k}</dt><dd className="font-semibold">{v}</dd></div>
        ))}
      </dl>
      <p className="mt-5 text-[13px] font-medium">Buscar número ganador</p>
      <p className="mt-2 flex items-center justify-between rounded-md border border-ink px-3 py-2">
        <span className="num text-[20px] tracking-[0.1em]">48213</span><Search size={16} aria-hidden="true" />
      </p>
      <div className={`mt-2 rounded-md bg-gold p-3 delay-300 ${pop} ${on ? '' : 'translate-y-4 opacity-0'}`}>
        <p className="text-[15px] font-semibold">Carolina M.</p>
        <p className="mt-0.5 flex items-center gap-1 text-[12px]"><Check size={13} strokeWidth={3} aria-hidden="true" /> 3 números, pagados por PSE</p>
      </div>
    </div>
  )
}

export default function ProblemScroll() {
  const track = useRef(null)
  const stage = useRef(null)
  const [step, setStep] = useState(0)
  const [shown, setShown] = useState(CHAT.length) // mensajes visibles del chat

  useEffect(() => {
    const update = () => {
      const { top, height } = track.current.getBoundingClientRect()
      const room = height - stage.current.offsetHeight
      if (room <= 1) return // versión simple, sin efecto
      const pos = Math.max(0, ((64 - top) / room) * STEPS.length)
      setStep(Math.min(STEPS.length - 1, Math.floor(pos)))
      setShown(Math.min(CHAT.length, 1 + Math.floor(pos * (CHAT.length + 1))))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const screens = [<Chat shown={shown} />, <Frozen />, <InOrder on={step === 2} />]

  return (
    <section className="bg-canvas-2 pb-12 lg:pb-6" aria-label="Por qué tener tu propia página de rifas">
      <div ref={track} className="flow-track">
        <div ref={stage} className="flow-stage wrap">
          <div className="flow-steps">
            {STEPS.map((s, i) => (
              <div key={s.title} data-on={i === step} className="flow-step">
                <h2 className="display text-[28px] leading-[0.95] lg:text-[clamp(3rem,4.6vw,3.8rem)]">{s.title}</h2>
                <p className="mt-2.5 max-w-lg text-[15px] leading-normal text-ink-soft lg:mt-6 lg:text-[18px] lg:leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="flow-phone rounded-[30px] bg-ink p-2 shadow-lift" aria-hidden="true">
            <div className="relative h-full overflow-hidden rounded-[23px] bg-ink">
              {screens.map((screen, i) => (
                <div key={i} className={`absolute inset-0 bg-white transition-transform duration-500 ease-out motion-reduce:transition-none ${i <= step ? '' : 'translate-x-full'}`}>{screen}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="wrap mt-2 text-center text-[13px] text-ink-soft lg:text-right">Pantallas de ejemplo.</p>
    </section>
  )
}
