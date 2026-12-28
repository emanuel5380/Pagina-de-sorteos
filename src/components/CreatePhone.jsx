import { useEffect, useRef, useState } from 'react'
import { Bike, Car, Check, Smartphone } from 'lucide-react'
import Phone, { fmt, phoneBtn, pop } from './Phone'

// Creación de una rifa simulada: escoger, publicar y verla vender. No guarda nada.
const PRIZES = [
  { name: 'Moto', title: 'Moto 0 km', slug: 'moto', Icon: Bike },
  { name: 'Carro', title: 'Carro 0 km', slug: 'carro', Icon: Car },
  { name: 'iPhone', title: 'iPhone nuevo', slug: 'iphone', Icon: Smartphone },
]
const SIZES = [100, 1000, 10000]
const PRICES = [2000, 5000, 10000]
const SOLD = 0.61 // parte vendida que muestra la última pantalla

const count = (n) => n.toLocaleString('es-CO')

function Options({ label, options, value, onChange, show }) {
  return (
    <div className="mt-3.5">
      <p className="text-[13px] font-medium">{label}</p>
      <div className="mt-1.5 grid grid-cols-3 gap-1.5" role="radiogroup" aria-label={label}>
        {options.map((o) => {
          const on = o === value
          return (
            <button key={show(o)} type="button" role="radio" aria-checked={on} onClick={() => onChange(o)}
              className={`rounded-md border py-2.5 text-center text-[13px] font-semibold tabular-nums transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.96] ${on ? 'border-ink bg-ink text-white' : 'border-ink/15 hover:border-ink/50'}`}>
              {show(o)}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Create({ rifa, set, busy, publish }) {
  return (
    <div className="flex h-full flex-col p-4">
      <p className="text-[12px] text-ink-mute">Tu panel</p>
      <p className="display mt-0.5 text-[28px] leading-none">Crear rifa</p>
      <fieldset disabled={busy}>
        <Options label="¿Qué rifas?" options={PRIZES} value={rifa.prize} onChange={(prize) => set({ prize })} show={(p) => p.name} />
        <Options label="¿Cuántos números?" options={SIZES} value={rifa.size} onChange={(size) => set({ size })} show={count} />
        <Options label="¿A cómo cada uno?" options={PRICES} value={rifa.price} onChange={(price) => set({ price })} show={fmt} />
      </fieldset>
      <div className="mt-auto flex items-baseline justify-between">
        <span className="text-[12px] text-ink-mute">Si vendes todo</span>
        <span className="text-[19px] font-semibold tabular-nums" aria-live="polite">{fmt(rifa.size * rifa.price)}</span>
      </div>
      <button type="button" onClick={publish} disabled={busy} className={`${phoneBtn} mt-2.5 text-white ${busy ? 'bg-ink' : 'bg-brand hover:bg-brand-dark'}`}>
        {busy ? 'Publicando…' : 'Publicar rifa'}
      </button>
    </div>
  )
}

function Published({ on, rifa, next }) {
  const { Icon, title, slug } = rifa.prize
  return (
    <div className="flex h-full flex-col">
      <p className="flex items-center justify-center gap-1.5 bg-gold py-2 text-[13px] font-semibold"><Check size={15} strokeWidth={3} aria-hidden="true" /> Ya está en venta</p>
      <div className="relative overflow-hidden bg-brand px-4 pb-5 pt-24 text-white">
        <Icon size={92} strokeWidth={1.2} aria-hidden="true" className={`absolute right-3 top-4 text-white/85 delay-200 ${pop} ${on ? '' : 'translate-x-16 opacity-0'}`} />
        <p className="display text-[34px] leading-[0.9]">{title}</p>
        <p className="mt-2 text-[12px]">{count(rifa.size)} números a {fmt(rifa.price)}</p>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[12px] text-ink-mute">El enlace para compartir</p>
        <p className="mt-1.5 border-b border-ink pb-2 text-[15px] font-semibold">tupagina.com/{slug}</p>
        <button type="button" onClick={next} className={`${phoneBtn} mt-auto bg-ink text-white hover:bg-ink-soft`}>Ver cómo se vende</button>
      </div>
    </div>
  )
}

function Selling({ on, rifa, restart }) {
  const sold = Math.round(rifa.size * SOLD)
  return (
    <div className="flex h-full flex-col bg-ink p-4 text-white">
      <p className="text-[12px] text-white/70">{rifa.prize.title}</p>
      <p className="mt-1 text-[28px] font-semibold leading-none tabular-nums">{fmt(sold * rifa.price)}</p>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
        <div className="h-full origin-left rounded-full bg-gold transition-transform delay-300 duration-1000 ease-out motion-reduce:transition-none" style={{ transform: `scaleX(${on ? SOLD : 0})` }} />
      </div>
      <p className="mt-1.5 text-[12px] text-white/70">{count(sold)} de {count(rifa.size)} vendidos</p>
      <ul className="mt-4 text-[13px]">
        {[['Carolina M.', 5], ['Andrés P.', 3], ['Luz G.', 1], ['Jorge R.', 2]].map(([name, qty], i) => (
          <li key={name} style={{ transitionDelay: on ? `${300 + i * 110}ms` : '0ms' }}
            className={`flex justify-between border-b border-white/15 py-2.5 ${pop} ${on ? '' : 'translate-y-4 opacity-0'}`}>
            <span>{name}</span><span className="font-semibold tabular-nums">{fmt(qty * rifa.price)}</span>
          </li>
        ))}
      </ul>
      <button type="button" onClick={restart} className={`${phoneBtn} mt-auto bg-white text-ink hover:bg-canvas-2`}>Crear otra rifa</button>
    </div>
  )
}

export default function CreatePhone({ className }) {
  const [step, setStep] = useState(0)
  const [busy, setBusy] = useState(false)
  const [rifa, setRifa] = useState({ prize: PRIZES[0], size: SIZES[1], price: PRICES[1] })
  const timer = useRef()

  useEffect(() => () => clearTimeout(timer.current), [])
  const publish = () => {
    setBusy(true)
    timer.current = setTimeout(() => { setBusy(false); setStep(1) }, 900)
  }

  return (
    <Phone step={step} label="Crear una rifa de ejemplo en el celular" className={className} views={[
      <Create rifa={rifa} set={(change) => setRifa({ ...rifa, ...change })} busy={busy} publish={publish} />,
      <Published on={step >= 1} rifa={rifa} next={() => setStep(2)} />,
      <Selling on={step >= 2} rifa={rifa} restart={() => setStep(0)} />,
    ]} />
  )
}
