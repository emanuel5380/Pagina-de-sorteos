import { useEffect, useRef, useState } from 'react'
import { Shuffle, RotateCcw, Sparkles } from 'lucide-react'
import { waLink } from '../config'
import SectionHead from './SectionHead'

const fmt = (n) => '$' + n.toLocaleString('es-CO')
const pad = (n, d = 2) => String(n).padStart(d, '0')
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ─────────── Modo AL AZAR (4, 5 o 6 cifras, el sistema asigna) ─────────── */
const PACKS = [
  { qty: 1, price: 5000 },
  { qty: 3, price: 14000, tag: '-7%' },
  { qty: 5, price: 22000, tag: '-12%' },
  { qty: 10, price: 40000, tag: 'Más vendido' },
]
const DIGITS = [4, 5, 6]
const SOLD_SHARE = 0.642 // porcentaje ya vendido en la rifa demo

// Un número que "rueda" como un rodillo de lotería antes de quedarse quieto
function RollingNumber({ value, delay }) {
  const d = value.length
  const [shown, setShown] = useState(reduceMotion() ? value : '0'.repeat(d))
  const [done, setDone] = useState(reduceMotion())
  useEffect(() => {
    if (reduceMotion()) return
    const iv = setInterval(() => setShown(pad(Math.floor(Math.random() * 10 ** d), d)), 55)
    const t = setTimeout(() => { clearInterval(iv); setShown(value); setDone(true) }, 650 + delay)
    return () => { clearInterval(iv); clearTimeout(t) }
  }, [value, delay])
  return (
    <span className={`grid h-12 place-items-center rounded-md font-mono text-[15px] font-bold tabular-nums transition-[background-color,transform,box-shadow] duration-300 ease-out ${
      done ? 'bg-gold text-ink shadow-[0_6px_16px_-6px_rgba(255,194,61,0.7)]' : 'scale-95 bg-white text-ink/40'}`}>
      {shown}
    </span>
  )
}

function RandomMode() {
  const [digits, setDigits] = useState(5)
  const [pack, setPack] = useState(PACKS[1])
  const [draw, setDraw] = useState(null) // { id, numbers }
  const taken = useRef(new Set())

  const buy = () => {
    const nums = []
    while (nums.length < pack.qty) {
      const n = pad(Math.floor(Math.random() * 10 ** digits), digits)
      if (!taken.current.has(n) && !nums.includes(n)) nums.push(n)
    }
    nums.forEach((n) => taken.current.add(n))
    setDraw({ id: Date.now(), numbers: nums, price: pack.price })
  }
  const changeDigits = (d) => { setDigits(d); setDraw(null); taken.current = new Set() }
  const total = 10 ** digits
  const sold = Math.round(total * SOLD_SHARE) + taken.current.size

  return (
    <>
      <div className="mb-5 flex items-center gap-3 px-1">
        <p className="text-[13px] font-medium text-ink-mute">Tamaño de la rifa</p>
        <div className="flex gap-1.5" role="radiogroup" aria-label="Cifras de la rifa">
          {DIGITS.map((d) => (
            <button key={d} type="button" role="radio" aria-checked={digits === d} onClick={() => changeDigits(d)}
              className={`rounded-md border px-3 py-1.5 font-mono text-[12px] font-bold transition-colors ${
                digits === d ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white hover:border-ink/40'}`}>
              {d} cifras
            </button>
          ))}
        </div>
      </div>
      <Progress label={`Rifa demo · ${total.toLocaleString('es-CO')} números`} value={sold} total={total} />

      <p className="mt-6 px-1 text-[13px] font-medium text-ink-mute">1 · ¿Cuántos números quieres?</p>
      <div className="mt-3 grid grid-cols-4 gap-2" role="radiogroup" aria-label="Paquete de números">
        {PACKS.map((p) => {
          const on = p.qty === pack.qty
          return (
            <button key={p.qty} type="button" role="radio" aria-checked={on} onClick={() => setPack(p)}
              className={`relative rounded-lg border px-2 pb-3 pt-4 text-center transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.96] ${
                on ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white hover:border-ink/40'}`}>
              {p.tag && (
                <span className={`absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${
                  p.qty === 10 ? 'bg-brand text-white' : 'bg-gold text-ink'}`}>{p.tag}</span>
              )}
              <span className="block text-2xl font-semibold leading-none">{p.qty}</span>
              <span className={`mt-1 block font-mono text-[10px] ${on ? 'text-white/70' : 'text-ink-mute'}`}>{fmt(p.price)}</span>
            </button>
          )
        })}
      </div>

      <button type="button" onClick={buy} className="btn-dark mt-4 w-full">
        <Sparkles size={16} /> Comprar y asignar mis números
      </button>

      <p className="mt-6 px-1 text-[13px] font-medium text-ink-mute">2 · Tus números de la suerte</p>
      <div className="mt-3 grid min-h-[48px] grid-cols-3 gap-2 sm:grid-cols-5" aria-live="polite">
        {draw
          ? draw.numbers.map((n, i) => <RollingNumber key={draw.id + n} value={n} delay={i * 110} />)
          : <p className="col-span-full grid h-12 place-items-center rounded-xl border-2 border-dashed border-ink/15 text-[13px] text-ink-mute">Aquí aparecerán tus números al azar</p>}
      </div>

      <Summary text={draw ? `${draw.numbers.length} número${draw.numbers.length > 1 ? 's' : ''} asignado${draw.numbers.length > 1 ? 's' : ''}` : 'Sin números aún'} total={draw ? draw.price : 0} />
    </>
  )
}

/* ─────────── Modo TABLA (2 cifras, el cliente escoge) ─────────── */
const PRICE = 10000
const SOLD = new Set([1, 4, 9, 12, 15, 17, 20, 22, 25, 28, 33, 36, 37, 40, 43, 47, 50, 51, 54, 59, 61, 64, 67, 68, 71, 75, 78, 80, 83, 86, 89, 91, 94, 95, 98])

function PickMode() {
  const [picked, setPicked] = useState([])
  const toggle = (n) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n].sort((a, b) => a - b)))
  const random = () => {
    const free = Array.from({ length: 100 }, (_, i) => i).filter((n) => !SOLD.has(n) && !picked.includes(n))
    if (free.length) toggle(free[Math.floor(Math.random() * free.length)])
  }

  return (
    <>
      <Progress label="Rifa demo · 2 cifras" value={SOLD.size + picked.length} total={100} />
      <div className="mt-5 grid grid-cols-10 gap-1 sm:gap-1.5" role="group" aria-label="Tabla de números de la rifa demo">
        {Array.from({ length: 100 }, (_, n) => {
          const isSold = SOLD.has(n), on = picked.includes(n)
          return (
            <button key={n} type="button" disabled={isSold} onClick={() => toggle(n)} aria-pressed={on}
              aria-label={`Número ${pad(n)}${isSold ? ', vendido' : ''}`}
              className={`aspect-square rounded-full font-mono text-[10px] font-bold transition-[transform,background-color,color] duration-150 ease-out sm:text-[12px] ${
                isSold ? 'cursor-not-allowed bg-canvas text-ink/25'
                  : on ? 'scale-110 bg-gold text-ink shadow-[0_4px_12px_-2px_rgba(255,194,61,0.6)]'
                  : 'bg-white text-ink hover:bg-ink hover:text-white active:scale-90'
              }`}>
              {pad(n)}
            </button>
          )
        })}
      </div>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={random} className="btn-ghost flex-1 !py-2.5 !text-[14px]"><Shuffle size={15} /> Uno al azar</button>
        <button type="button" onClick={() => setPicked([])} disabled={!picked.length} aria-label="Limpiar selección" className="btn-ghost !px-4 !py-2.5 disabled:opacity-35"><RotateCcw size={15} /></button>
      </div>
      <Summary text={picked.length ? `${picked.length} × ${picked.map((n) => pad(n)).join(' · ')}` : 'Toca tus números'} total={picked.length * PRICE} />
    </>
  )
}

/* ─────────── Piezas compartidas ─────────── */
function Progress({ label, value, total }) {
  const pct = Math.min(100, (value / total) * 100)
  return (
    <div className="px-1">
      <div className="flex items-baseline justify-between">
        <p className="text-[17px] font-semibold tracking-[-0.02em]">{label}</p>
        <p className="font-mono text-[12px] font-bold tabular-nums">{Math.round(pct)}% vendido</p>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-canvas-2">
        <div className="h-full rounded-full bg-brand transition-[width] duration-500 ease-out" style={{ width: pct + '%' }} />
      </div>
    </div>
  )
}

function Summary({ text, total }) {
  return (
    <div className="mt-5 flex items-center justify-between gap-3 border-t-2 border-dashed border-ink/15 px-1 pt-5">
      <div className="min-w-0">
        <p className="truncate text-[12px] text-ink-mute">{text}</p>
        <p className="text-2xl font-semibold tabular-nums">{fmt(total)}</p>
      </div>
      <a href={waLink('Hola, probé la demo y quiero una página de rifas así para mi negocio.')} target="_blank" rel="noopener noreferrer" className="btn-brand flex-shrink-0 !px-5 !py-3 !text-[14px]">
        Quiero una así
      </a>
    </div>
  )
}

const MODES = [
  { id: 'azar', label: 'Al azar', title: 'El sistema asigna', text: 'El comprador elige cuántos números quiere y recibe números aleatorios sin repetir. Rápido y transparente.' },
  { id: 'tabla', label: 'A elección', title: 'El cliente escoge', text: 'El comprador ve la tabla y toca sus números de la suerte. Los vendidos se bloquean al instante.' },
]

export default function Demo() {
  const [mode, setMode] = useState('azar')

  return (
    <section id="demo" className="bg-ink py-20 text-white lg:py-28" aria-labelledby="demo-titulo">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionHead dark id="demo-titulo" title="Dos formas de vender. Tú decides cuál.">
            Cada rifa puede venderse con números al azar o dejando que el cliente escoja. Pruébalas aquí. Es lo mismo que verán tus compradores en el celular.
          </SectionHead>
        </div>

        <div className="rounded-xl bg-canvas p-4 text-ink sm:p-6 lg:col-span-6 lg:col-start-7">
          {/* Selector de modo con indicador deslizante */}
          <div className="relative mb-6 grid grid-cols-2 rounded-full bg-canvas p-1" role="tablist" aria-label="Modo de venta">
            <span className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-sm transition-transform duration-300 ease-out ${mode === 'tabla' ? 'translate-x-full' : ''}`} aria-hidden="true" />
            {MODES.map((m) => (
              <button key={m.id} type="button" role="tab" aria-selected={mode === m.id} onClick={() => setMode(m.id)}
                className={`relative rounded-full py-2.5 text-[14px] font-semibold transition-colors ${mode === m.id ? 'text-ink' : 'text-ink-mute hover:text-ink'}`}>
                {m.label}
              </button>
            ))}
          </div>
          {mode === 'azar' ? <RandomMode /> : <PickMode />}
          <p className="mt-4 text-center text-[12px] text-ink-mute">Simulación. No es una rifa real y no se cobra nada.</p>
        </div>
      </div>
    </section>
  )
}
