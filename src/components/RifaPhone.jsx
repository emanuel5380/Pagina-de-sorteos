import { useEffect, useRef, useState } from 'react'
import { Car, Check, ChevronLeft } from 'lucide-react'

// Compra simulada dentro de un celular: elegir, pagar, recibir números y ver la venta en el panel.
// No cobra ni guarda nada.
const PACKS = [{ qty: 1, price: 5000 }, { qty: 3, price: 14000 }, { qty: 5, price: 22000 }, { qty: 10, price: 40000 }]
const BANKS = ['Bancolombia', 'Davivienda', 'Banco de Bogotá']
const SAMPLE = ['48213', '07945', '91360', '25718', '63094', '10482', '77531', '39206', '84657', '52170']
const TODAY = 1240000 // ventas de ejemplo antes de esta compra

const fmt = (n) => '$' + n.toLocaleString('es-CO')
const plural = (n) => `${n} número${n > 1 ? 's' : ''}`
const drawNumbers = (qty) => {
  const set = new Set()
  while (set.size < qty) set.add(String(Math.floor(Math.random() * 100000)).padStart(5, '0'))
  return [...set]
}

const btn = 'block w-full rounded-full py-2.5 text-center text-[13px] font-semibold transition-[transform,background-color] duration-150 ease-out active:scale-[0.97]'
const pop = 'transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none'

function Choose({ pack, choose, next }) {
  return (
    <>
      <p className="bg-gold py-1 text-center text-[12px] font-semibold text-ink">Ejemplo · No es una rifa real</p>
      <div className="relative bg-brand p-4 text-white">
        <Car size={54} strokeWidth={1.3} className="absolute right-3 top-4 text-white/85" aria-hidden="true" />
        <p className="text-[12px] font-medium">Premio mayor</p>
        <p className="display mt-1 text-[28px] leading-[0.9]">Camioneta<br />+ moto 0 km</p>
        <p className="mt-2 text-[12px]">Juega con la Lotería de Medellín</p>
      </div>
      <div className="p-4">
        <p className="text-[13px] font-medium">¿Cuántos números quieres?</p>
        <div className="mt-2 grid grid-cols-2 gap-1.5" role="radiogroup" aria-label="Cantidad de números">
          {PACKS.map((p) => {
            const on = p.qty === pack.qty
            return (
              <button key={p.qty} type="button" role="radio" aria-checked={on} onClick={() => choose(p)}
                className={`rounded-md border py-2 text-center transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96] ${on ? 'border-ink bg-ink text-white' : 'border-ink/15 hover:border-ink/50'}`}>
                <span className="block text-[17px] font-semibold leading-none">{p.qty}</span>
                <span className={`mt-1 block text-[12px] ${on ? 'text-white/80' : 'text-ink-mute'}`}>{fmt(p.price)}</span>
              </button>
            )
          })}
        </div>
        <button type="button" onClick={next} className={`${btn} mt-3 bg-brand text-white hover:bg-brand-dark`}>Pagar {fmt(pack.price)}</button>
      </div>
    </>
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
        <p className="text-[12px] text-ink-mute">{plural(pack.qty)}</p>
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
        className={`${btn} mt-auto text-white ${status === 'idle' ? 'bg-brand hover:bg-brand-dark' : 'bg-ink'}`}>
        <span className="flex items-center justify-center gap-1.5">
          {status === 'paid' && <Check size={15} strokeWidth={3} className="text-gold" aria-hidden="true" />}{label}
        </span>
      </button>
      <p className="mt-2 text-center text-[12px] text-ink-mute">Simulación, no se cobra nada</p>
    </div>
  )
}

function Ticket({ on, numbers, next }) {
  const many = numbers.length > 3
  return (
    <div className="flex h-full flex-col p-4">
      <p className="display text-[28px] leading-none">Tus números</p>
      <ul className={`mt-3 grid gap-1.5 ${many ? 'grid-cols-2' : ''}`}>
        {numbers.map((n, i) => (
          <li key={n} style={{ transitionDelay: on ? `${200 + i * 90}ms` : '0ms' }}
            className={`num rounded-md bg-gold text-center tracking-[0.1em] ${many ? 'py-1 text-[16px]' : 'py-2 text-[21px]'} ${pop} ${on ? '' : 'translate-y-4 opacity-0'}`}>
            {n}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[12px] text-ink-soft">Al comprador le llegan por WhatsApp.</p>
      <button type="button" onClick={next} className={`${btn} mt-auto bg-ink text-white hover:bg-ink-soft`}>Ver la venta en el panel</button>
    </div>
  )
}

function Panel({ on, pack, bought, restart }) {
  return (
    <div className="flex h-full flex-col bg-ink p-4 text-white">
      <p className="text-[12px] text-white/70">Tu panel · Ventas de hoy</p>
      <p className="mt-1 text-[28px] font-semibold leading-none tabular-nums">{fmt(TODAY + pack.price)}</p>
      <div className="mt-3 h-1.5 rounded-full bg-white/15"><div className="h-full w-[68%] rounded-full bg-gold" /></div>
      <p className="mt-1.5 text-[12px] text-white/70">68% de la rifa vendida</p>
      <div className={`mt-3 rounded-lg bg-white p-3 text-ink delay-200 ${pop} ${on ? '' : 'translate-y-5 opacity-0'}`}>
        <div className="flex justify-between text-[13px] font-semibold"><span>{bought ? 'Tu compra' : 'Carolina M.'}</span><span>{fmt(pack.price)}</span></div>
        <p className="mt-0.5 text-[12px] text-ink-mute">{plural(pack.qty)}, pagado por PSE</p>
      </div>
      <ul className="text-[13px]">
        {[['Andrés P.', 22000], ['Luz G.', 5000]].map(([n, v]) => (
          <li key={n} className="flex justify-between border-b border-white/15 px-3 py-2"><span>{n}</span><span className="tabular-nums">{fmt(v)}</span></li>
        ))}
      </ul>
      <button type="button" onClick={restart} className={`${btn} mt-auto bg-white text-ink hover:bg-canvas-2`}>Comprar otra vez</button>
    </div>
  )
}

export default function RifaPhone({ className = '' }) {
  const [step, setStep] = useState(0) // pantalla visible
  const [pack, setPack] = useState(PACKS[1])
  const [bank, setBank] = useState(BANKS[0])
  const [status, setStatus] = useState('idle') // idle | busy | paid
  const [numbers, setNumbers] = useState(SAMPLE.slice(0, 3))
  const screens = useRef([])
  const current = useRef(step)
  const moved = useRef(false)
  const timers = useRef([])

  const go = (i) => { moved.current = true; setStep(i) }
  const choose = (p) => {
    timers.current.forEach(clearTimeout)
    setPack(p); setStatus('idle'); setNumbers(SAMPLE.slice(0, p.qty))
  }
  const pay = () => {
    if (status === 'paid') return go(2)
    setStatus('busy')
    timers.current = [
      setTimeout(() => { setNumbers(drawNumbers(pack.qty)); setStatus('paid') }, 1200),
      // Solo avanza si la persona sigue en la pantalla de pago
      setTimeout(() => { if (current.current === 1) go(2) }, 1900),
    ]
  }

  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  // Al cambiar de pantalla, el foco del teclado pasa a la pantalla nueva
  useEffect(() => {
    current.current = step
    if (moved.current) screens.current[step]?.focus({ preventScroll: true })
  }, [step])

  const views = [
    <Choose pack={pack} choose={choose} next={() => go(1)} />,
    <Pay pack={pack} bank={bank} setBank={setBank} status={status} pay={pay} back={() => go(0)} />,
    <Ticket on={step >= 2} numbers={numbers} next={() => go(3)} />,
    <Panel on={step >= 3} pack={pack} bought={status === 'paid'} restart={() => { choose(PACKS[1]); go(0) }} />,
  ]

  return (
    <div role="group" aria-label="Compra de ejemplo en el celular" className={`rounded-[30px] bg-ink p-2 shadow-lift ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[23px] bg-ink">
        {views.map((view, i) => (
          <div key={i} ref={(el) => { screens.current[i] = el }} tabIndex={-1} inert={i === step ? undefined : ''}
            className={`absolute inset-0 bg-white text-ink !ring-0 transition-transform duration-500 ease-out motion-reduce:transition-none ${i <= step ? '' : 'translate-x-full'}`}>
            {view}
          </div>
        ))}
      </div>
    </div>
  )
}
