import { useEffect, useRef, useState } from 'react'
import { Car, Check, ChevronLeft } from 'lucide-react'
import Phone, { fmt, phoneBtn, pop } from './Phone'
import { RIFA, pesos, cifras, cuantos, vendidoCon, consejo, esBendecido, sortear } from '../tienda'

// Compra simulada dentro de un celular: elegir, pagar, recibir números y ver la venta en el panel.
// Misma rifa y mismas reglas que la demo (tienda.js). No cobra ni guarda nada.
const PACKS = RIFA.paquetes.map(([qty, price]) => ({ qty, price }))
const POPULAR = PACKS.find((p) => p.qty === RIFA.popular)
const BANKS = ['Bancolombia', 'Davivienda', 'Banco de Bogotá']
const SAMPLE = [4821, 794, 9136, 2571, 6309, 1048, 7753, 3920, 8465, 5217]
const TODAY = 1240000 // ventas de ejemplo antes de esta compra

function Choose({ pack, choose, next }) {
  const { texto, ahorro } = consejo(pack.qty)
  return (
    <div className="flex h-full flex-col bg-brand">
      <p className="bg-gold py-1 text-center text-[12px] font-semibold text-ink">Ejemplo · No es una rifa real</p>
      <div className="relative flex-1 px-4 pt-4 text-white">
        <Car size={54} strokeWidth={1.3} className="absolute right-3 top-4 text-white/85" aria-hidden="true" />
        <p className="text-[12px] font-medium">Premio mayor</p>
        <p className="display mt-1 text-[28px] leading-[0.9]">Camioneta<br />+ moto 0 km</p>
      </div>
      <div className="rounded-t-[18px] bg-[#f7f3ec] p-3 pt-3.5">
        <p className="text-[12px] font-semibold">{vendidoCon(0)} % vendido</p>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#e6dccb]"><div className="h-full rounded-full bg-brand" style={{ width: `${vendidoCon(0)}%` }} /></div>
        <div className="mt-3 flex items-baseline justify-between gap-2">
          <p className="whitespace-nowrap text-[12.5px] font-semibold">¿Cuántos quieres?</p>
          <p className={`whitespace-nowrap text-[11px] ${ahorro ? 'font-semibold text-[#17502b]' : 'text-ink-mute'}`}>{texto}</p>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-x-1.5 gap-y-2" role="radiogroup" aria-label="Cantidad de números">
          {PACKS.map((p) => {
            const on = p.qty === pack.qty
            return (
              <button key={p.qty} type="button" role="radio" aria-checked={on} onClick={() => choose(p)}
                className={`relative rounded-[11px] border pb-1.5 pt-2 text-center transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96] ${on ? 'border-ink bg-ink text-white' : 'border-[#e8e0d3] bg-white hover:border-ink/50'}`}>
                {p.qty === RIFA.popular && <span className="absolute -top-[7px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[5px] bg-gold px-1.5 py-[2px] text-[10px] font-semibold leading-none text-ink">Más popular</span>}
                <span className="block text-[16px] font-semibold leading-none">{p.qty}</span>
                <span className={`mt-1 block text-[11.5px] leading-none tabular-nums ${on ? 'text-white/80' : 'text-ink-mute'}`}>{pesos(p.price)}</span>
              </button>
            )
          })}
        </div>
        <button type="button" onClick={next} className="mt-3 flex w-full items-center justify-between rounded-[12px] bg-brand px-4 py-3 text-[14px] font-semibold tabular-nums text-white transition-[transform,background-color] duration-150 ease-out hover:bg-brand-dark active:scale-[0.98]">
          <span>Comprar</span><span>{pesos(pack.price)}</span>
        </button>
      </div>
    </div>
  )
}

function Pay({ pack, bank, setBank, status, pay, back }) {
  const label = { idle: `Pagar ${fmt(pack.price)} por PSE`, busy: 'Confirmando con el banco…', paid: 'Pago confirmado' }[status]
  return (
    <div className="flex h-full flex-col p-4 pt-3">
      <button type="button" onClick={back} className="-ml-1 flex items-center self-start gap-0.5 py-1 text-[12px] font-medium text-ink-mute hover:text-ink">
        <ChevronLeft size={14} aria-hidden="true" /> Volver
      </button>
      <div className="mt-1 flex items-baseline justify-between">
        <p className="text-[12px] text-ink-mute">{cuantos(pack.qty)}</p>
        <p className="text-[24px] font-semibold leading-none tabular-nums">{fmt(pack.price)}</p>
      </div>
      <p className="mt-4 text-[13px] font-medium">Elige tu banco</p>
      <div className="mt-1 border-t border-ink/10" role="radiogroup" aria-label="Banco">
        {BANKS.map((b) => (
          <button key={b} type="button" role="radio" aria-checked={b === bank} disabled={status !== 'idle'} onClick={() => setBank(b)}
            className="flex w-full items-center justify-between border-b border-ink/10 py-2.5 text-left text-[13px]">
            {b}
            <span className={`h-4 w-4 rounded-full border ${b === bank ? 'border-[5px] border-brand' : 'border-ink/30'}`} aria-hidden="true" />
          </button>
        ))}
      </div>
      <button type="button" onClick={pay} disabled={status === 'busy'} aria-live="polite"
        className={`${phoneBtn} mt-auto text-white ${status === 'idle' ? 'bg-brand hover:bg-brand-dark' : 'bg-ink'}`}>
        <span className="flex items-center justify-center gap-1.5">
          {status === 'paid' && <Check size={15} strokeWidth={3} className="text-gold" aria-hidden="true" />}{label}
        </span>
      </button>
      <p className="mt-2 text-center text-[12px] text-ink-mute">Simulación, no se cobra nada</p>
    </div>
  )
}

function Ticket({ on, numbers, next }) {
  return (
    <div className="flex h-full flex-col bg-[#f7f3ec] p-4">
      <p className="flex items-center gap-1.5 self-start rounded-md bg-[#dff0df] px-2 py-1 text-[12px] font-semibold text-[#17502b]"><Check size={13} strokeWidth={2.6} aria-hidden="true" /> Pago confirmado</p>
      <p className="display mt-2.5 text-[28px] leading-none">{numbers.length === 1 ? 'Este es tu número' : `Tus ${numbers.length} números`}</p>
      <p className="mt-1.5 text-[12px] text-ink-soft">También te llegan al correo.</p>
      <ul className="mt-3 grid min-h-0 flex-1 auto-rows-[38px] grid-cols-3 gap-1.5 overflow-y-auto" tabIndex={numbers.length > 15 ? 0 : undefined}>
        {numbers.map((n, i) => (
          <li key={n} style={{ transitionDelay: on ? `${200 + Math.min(i, 12) * 45}ms` : '0ms' }}
            className={`grid place-content-center rounded-[10px] border text-[16px] font-semibold tabular-nums ${esBendecido(n) ? 'border-gold bg-gold' : 'border-[#e8e0d3] bg-white'} ${pop} ${on ? '' : 'scale-50 opacity-0'}`}>
            {cifras(n)}
          </li>
        ))}
      </ul>
      <button type="button" onClick={next} className={`${phoneBtn} mt-3 bg-ink text-white hover:bg-ink-soft`}>Ver la venta en el panel</button>
    </div>
  )
}

function Panel({ on, pack, bought, restart }) {
  return (
    <div className="flex h-full flex-col bg-ink p-4 text-white">
      <p className="text-[12px] text-white/70">Tu panel · Ventas de hoy</p>
      <p className="mt-1 text-[28px] font-semibold leading-none tabular-nums">{fmt(TODAY + pack.price)}</p>
      <div className="mt-3 h-1.5 rounded-full bg-white/15"><div className="h-full rounded-full bg-gold" style={{ width: `${vendidoCon(pack.qty)}%` }} /></div>
      <p className="mt-1.5 text-[12px] text-white/70">{vendidoCon(pack.qty)} % de la rifa vendida</p>
      <div className={`mt-3 rounded-lg bg-white p-3 text-ink delay-200 ${pop} ${on ? '' : 'translate-y-5 opacity-0'}`}>
        <div className="flex justify-between text-[13px] font-semibold"><span>{bought ? 'Tu compra' : 'Carolina M.'}</span><span>{fmt(pack.price)}</span></div>
        <p className="mt-0.5 text-[12px] text-ink-mute">{cuantos(pack.qty)}, pagado por PSE</p>
      </div>
      <ul className="text-[13px]">
        {[['Andrés P.', 125000], ['Luz G.', 5000]].map(([n, v]) => (
          <li key={n} className="flex justify-between border-b border-white/15 px-3 py-2"><span>{n}</span><span className="tabular-nums">{fmt(v)}</span></li>
        ))}
      </ul>
      <button type="button" onClick={restart} className={`${phoneBtn} mt-auto bg-white text-ink hover:bg-canvas-2`}>Comprar otra vez</button>
    </div>
  )
}

export default function RifaPhone({ className = '' }) {
  const [step, setStep] = useState(0) // pantalla visible
  const [pack, setPack] = useState(POPULAR)
  const [bank, setBank] = useState(BANKS[0])
  const [status, setStatus] = useState('idle') // idle | busy | paid
  const [numbers, setNumbers] = useState(SAMPLE)
  const current = useRef(step)
  const timers = useRef([])

  const choose = (p) => {
    timers.current.forEach(clearTimeout)
    setPack(p); setStatus('idle'); setNumbers(SAMPLE.slice(0, p.qty))
  }
  const pay = () => {
    if (status === 'paid') return setStep(2)
    setStatus('busy')
    timers.current = [
      setTimeout(() => { setNumbers(sortear(pack.qty, new Set())); setStatus('paid') }, 1200),
      // Solo avanza si la persona sigue en la pantalla de pago
      setTimeout(() => { if (current.current === 1) setStep(2) }, 1900),
    ]
  }

  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  useEffect(() => { current.current = step }, [step])

  const views = [
    <Choose pack={pack} choose={choose} next={() => setStep(1)} />,
    <Pay pack={pack} bank={bank} setBank={setBank} status={status} pay={pay} back={() => setStep(0)} />,
    <Ticket on={step >= 2} numbers={numbers} next={() => setStep(3)} />,
    <Panel on={step >= 3} pack={pack} bought={status === 'paid'} restart={() => { choose(POPULAR); setStep(0) }} />,
  ]

  return <Phone step={step} views={views} label="Compra de ejemplo en el celular" className={className} />
}
