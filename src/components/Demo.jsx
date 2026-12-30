import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, Minus, Plus, Ticket, X } from 'lucide-react'
import { waLink } from '../config'
import { RIFA, ESCOGE_MAX, pesos, cifras, cuantos, totalDe, vendidoCon, consejo, esBendecido, sePuedeEscoger, proponer, parecidos, sortear } from '../tienda'
import SectionHead from './SectionHead'

// La compra de la tienda real, para probarla: al azar o escogiendo. Estilos en .tda (index.css).
const quieto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const useEscena = typeof window === 'undefined' ? useEffect : useLayoutEffect

function Contador({ etiqueta, nota, n, min, max, poner }) {
  const [escrito, escribir] = useState(null) // mientras escribe se deja tal cual; al salir se acomoda
  const ajustar = (x) => { escribir(null); poner(Math.min(max, Math.max(min, Math.trunc(x) || min))) }
  return (
    <div className="mas">
      <span>{etiqueta}{nota && <small>{nota}</small>}</span>
      <button type="button" onClick={() => ajustar(n - 1)} disabled={n <= min} aria-label="Quitar uno"><Minus size={19} /></button>
      <input type="number" inputMode="numeric" min={min} max={max} value={escrito ?? n} aria-label={`${etiqueta}, entre ${min} y ${max}`}
        onChange={(e) => { const x = Number(e.target.value); escribir(e.target.value); if (Number.isInteger(x) && x >= min && x <= max && e.target.value) poner(x) }}
        onBlur={(e) => ajustar(Number(e.target.value))} />
      <button type="button" onClick={() => ajustar(n + 1)} disabled={n >= max} aria-label="Agregar uno"><Plus size={19} /></button>
    </div>
  )
}

function Cantidad({ n, poner }) {
  const { texto, ahorro } = consejo(n)
  return (
    <>
      <div className="info">
        <h4>¿Cuántos quieres?</h4>
        <p role="status" className={ahorro ? 'ahorro' : undefined}>{texto}</p>
      </div>
      <div className="ops" role="group" aria-label="Cantidades">
        {RIFA.paquetes.map(([c, vale]) => (
          <button key={c} type="button" className="op" aria-pressed={c === n} onClick={() => poner(c)}
            aria-label={`${cuantos(c)}, ${pesos(vale)}${c === RIFA.popular ? ', la más popular' : ''}`}>
            <b>{c}</b><span>{pesos(vale)}</span>{c === RIFA.popular && <small>Más popular</small>}
          </button>
        ))}
      </div>
      <Contador etiqueta="Otra cantidad" nota={`Hasta ${RIFA.max}`} n={n} min={RIFA.min} max={RIFA.max} poner={poner} />
    </>
  )
}

const DICE = {
  libre: (n) => `El ${n} está libre`,
  ocupado: (n) => `El ${n} ya tiene dueño`,
  repetido: (n) => `Ya escogiste el ${n}`,
  bendecido: (n) => `El ${n} es bendecido: solo sale al azar`,
}

function Escoger({ elegidos, setElegidos, azar, setAzar, mios }) {
  const [texto, setTexto] = useState('')
  const [como, setComo] = useState(null)
  const [error, setError] = useState('')
  const [girando, setGirando] = useState(false)
  const [libres, setLibres] = useState({ lista: [], parecidos: false })
  const relojes = useRef([])
  const d = RIFA.digitos
  const ocupados = new Set([...mios, ...elegidos])

  useEffect(() => { setLibres({ lista: proponer(ocupados), parecidos: false }); return () => relojes.current.forEach(clearInterval) }, [])

  const probar = (escrito) => {
    const solo = escrito.replace(/\D/g, '')
    const t = solo.length > d ? solo.slice(d, 2 * d) : solo // con la boleta llena, el siguiente dígito empieza otro
    setTexto(t); setError(''); setComo(null)
    if (t.length < d) return
    const n = Number(t)
    if (elegidos.includes(n)) return setComo('repetido')
    if (sePuedeEscoger(n, mios)) return setComo('libre')
    setComo(esBendecido(n) ? 'bendecido' : 'ocupado')
    setLibres({ lista: parecidos(n, ocupados), parecidos: true })
  }
  const suerte = () => {
    setGirando(true); setError('')
    const reloj = setInterval(() => !quieto() && setTexto(cifras(Math.floor(Math.random() * 10 ** d))), 60)
    const fin = setTimeout(() => {
      clearInterval(reloj)
      setTexto(cifras(proponer(ocupados, 1)[0])); setComo('libre'); setGirando(false)
    }, quieto() ? 0 : 900)
    relojes.current = [reloj, fin]
  }
  const agregar = (n) => {
    if (elegidos.includes(n)) return
    if (elegidos.length >= ESCOGE_MAX) return setError(`Puedes escoger hasta ${ESCOGE_MAX}. Los demás, al azar.`)
    setElegidos([...elegidos, n]); setTexto(''); setComo(null); setError('')
    const quedan = libres.lista.filter((x) => x !== n)
    setLibres(quedan.length < 2 ? { lista: proponer(new Set([...ocupados, n])), parecidos: false } : { ...libres, lista: quedan })
  }

  return (
    <>
      <div className="info"><h4>Escoge tus números</h4><p>{pesos(RIFA.precio)} cada número</p></div>
      <p className="regla">Escoge uno o varios, hasta {ESCOGE_MAX}. Si quieres más, el resto te sale al azar.</p>
      <form className="boleta" onSubmit={(e) => { e.preventDefault(); if (como === 'libre' && !girando) agregar(Number(texto)) }}>
        <label className="cuadros">
          <input inputMode="numeric" autoComplete="off" value={texto} readOnly={girando} onChange={(e) => probar(e.target.value)}
            aria-label={`Escribe tu número, de ${d} cifras`} aria-describedby="boleta-dice" />
          {Array.from({ length: d }, (_, i) => <span key={i} aria-hidden="true" className={`display ${i === Math.min(texto.length, d - 1) ? 'aqui' : ''}`}>{texto[i] ?? ''}</span>)}
        </label>
        <p id="boleta-dice" role="status" className={error || como === 'ocupado' ? 'no' : undefined}>
          {girando ? 'Buscando uno para ti…' : error || (como ? DICE[como](texto) : `Escribe ${d} cifras o prueba suerte`)}
        </p>
        <div className="dos">
          <button type="button" onClick={suerte} disabled={girando}>Probar suerte</button>
          <button className="quiero" disabled={como !== 'libre' || girando}>Lo quiero</button>
        </div>
      </form>
      {libres.lista.length > 0 && (
        <div className="libres">
          <h5>{libres.parecidos ? 'Parecidos que están libres' : 'Estos están libres'}</h5>
          <div>{libres.lista.map((n) => <button key={n} type="button" onClick={() => agregar(n)} aria-label={`Escoger el ${cifras(n)}`}>{cifras(n)}</button>)}</div>
        </div>
      )}
      {elegidos.length > 0 && (
        <>
          <div className="mios">
            <h5><b>Escogiste {cuantos(elegidos.length)}</b><span>Toca uno para quitarlo</span></h5>
            <div>{elegidos.map((n) => <button key={n} type="button" onClick={() => setElegidos(elegidos.filter((x) => x !== n))} aria-label={`Quitar el ${cifras(n)}`}>{cifras(n)}<X size={16} /></button>)}</div>
          </div>
          <Contador etiqueta="Al azar" nota={azar ? '' : 'Si quieres más'} n={azar} min={0} max={RIFA.max - elegidos.length} poner={setAzar} />
        </>
      )}
    </>
  )
}

const Bendecidos = ({ mios }) => (
  <section className="bendecidos" aria-label="Números bendecidos">
    <h4>Números bendecidos</h4>
    <p>Si te toca uno, ganas al instante.</p>
    <div className="bendecida">
      <h5>{RIFA.bendecidos[0].nombre}</h5>
      <ul>
        {RIFA.bendecidos.map(({ numero, ganador }) => {
          const gano = ganador || (mios.has(numero) && 'Carolina M.')
          return <li key={numero} className={gano ? 'salio' : undefined}><b>{cifras(numero)}</b>{gano && `Ganó ${gano}`}</li>
        })}
      </ul>
    </div>
  </section>
)

function YaCasi({ n, elegidos, total, atras, pagado }) {
  const [estado, setEstado] = useState('')
  const caja = useRef(null)
  const relojes = useRef([])
  useEffect(() => { caja.current.focus({ preventScroll: true }); return () => relojes.current.forEach(clearTimeout) }, [])
  const pagar = () => {
    setEstado('Apartando…')
    relojes.current = [setTimeout(() => setEstado('Confirmando el pago…'), 700), setTimeout(pagado, 1900)]
  }
  const lleva = elegidos.length ? elegidos.map(cifras).join(', ') + (n > elegidos.length ? ` y ${n - elegidos.length} al azar` : '') : cuantos(n)
  return (
    <div className="vista" ref={caja} tabIndex={-1}>
      <div className="alto">
        <button type="button" className="x" onClick={atras} disabled={!!estado} aria-label="Volver"><ChevronLeft size={21} /></button>
        <h4>Ya casi</h4>
      </div>
      <div className="resumen"><i><Ticket size={24} /></i><span><b>{lleva}</b><small>{RIFA.titulo}</small></span><b>{pesos(total)}</b></div>
      <div className="ficha">Te llegan a<b>carolina@ejemplo.co</b></div>
      <p>¡Hola otra vez, Carolina! Ya tenemos tus datos.</p>
      <button type="button" className="ya" onClick={pagar} disabled={!!estado} aria-live="polite"><span>{estado || 'Pagar'}</span><span>{pesos(total)}</span></button>
    </div>
  )
}

function Pagada({ numeros, otra }) {
  const caja = useRef(null)
  const gano = numeros.filter(esBendecido)
  useEscena(() => {
    caja.current.focus({ preventScroll: true })
    if (quieto()) return
    // Salen de a uno; del número 12 en adelante, todos juntos
    caja.current.querySelectorAll('.gano, .numeros li').forEach((e, i) => e.animate(
      [{ opacity: 0, transform: 'scale(.5) rotate(-6deg)' }, {}],
      { duration: 280, delay: Math.min(i, 12) * 45, easing: 'cubic-bezier(.2, 1.6, .4, 1)', fill: 'backwards' }))
  }, [])
  return (
    <div className="vista" ref={caja} tabIndex={-1}>
      <span className="etiqueta"><Check size={16} /> Pago confirmado</span>
      <h3 className="display">{numeros.length === 1 ? 'Este es tu número' : `Tus ${numeros.length} números`}</h3>
      <p>{RIFA.titulo}. También te llegan al correo.</p>
      {gano.length > 0 && (
        <div className="gano">
          <h4>¡Tienes {gano.length === 1 ? 'un número bendecido' : `${gano.length} números bendecidos`}!</h4>
          {gano.map((n) => <p key={n}>El {cifras(n)} ganó <strong className="display">{RIFA.bendecidos.find((b) => b.numero === n).nombre}</strong></p>)}
        </div>
      )}
      <ul className="numeros" tabIndex={numeros.length > 40 ? 0 : undefined}>
        {numeros.map((n) => <li key={n} className={esBendecido(n) ? 'gana' : undefined}>{cifras(n)}</li>)}
      </ul>
      <button type="button" className="ya solo" onClick={otra}>Comprar más números</button>
    </div>
  )
}

function Tienda() {
  const [vista, setVista] = useState('compra') // compra | datos | pagada
  const [escoge, setEscoge] = useState(false)
  const [cantidad, setCantidad] = useState(RIFA.paquetes[0][0])
  const [elegidos, setElegidos] = useState([])
  const [pedidos, setPedidos] = useState(0) // los que quiere al azar, además de los escogidos
  const [mios, setMios] = useState(() => new Set())
  const [numeros, setNumeros] = useState([])
  const caja = useRef(null)
  // Cada pantalla tiene otro alto: si la nueva quedó arriba, fuera de la vista, sube hasta ella
  const anterior = useRef(vista)
  useEffect(() => {
    if (anterior.current !== vista && caja.current.getBoundingClientRect().top < 64) caja.current.scrollIntoView({ block: 'start', behavior: 'instant' })
    anterior.current = vista
  }, [vista])

  const azar = Math.min(pedidos, RIFA.max - elegidos.length)
  const n = escoge ? (elegidos.length ? elegidos.length + azar : 0) : cantidad
  const total = n ? totalDe(n) : 0
  const pagado = () => {
    const r = sortear(n, mios, escoge ? elegidos : [])
    setNumeros(r); setMios(new Set([...mios, ...r])); setElegidos([]); setPedidos(0); setVista('pagada')
  }

  return (
    <div className="tda" ref={caja}>
      {vista === 'datos' && <YaCasi n={n} elegidos={escoge ? elegidos : []} total={total} atras={() => setVista('compra')} pagado={pagado} />}
      {vista === 'pagada' && <Pagada numeros={numeros} otra={() => setVista('compra')} />}
      {vista === 'compra' && (
        <div className="vista">
          <h3 className="display">{RIFA.titulo}</h3>
          <div className="vendido"><b>{vendidoCon(mios.size)} % vendido</b><div><i style={{ width: `${vendidoCon(mios.size)}%` }} /></div></div>
          <div className="modo" role="group" aria-label="Cómo quieres tus números">
            <button type="button" aria-pressed={!escoge} onClick={() => setEscoge(false)}>Al azar</button>
            <button type="button" aria-pressed={escoge} onClick={() => setEscoge(true)}>Escoger</button>
          </div>
          {escoge
            ? <Escoger elegidos={elegidos} setElegidos={setElegidos} azar={azar} setAzar={setPedidos} mios={mios} />
            : <Cantidad n={cantidad} poner={setCantidad} />}
          <Bendecidos mios={mios} />
          <button type="button" className={total ? 'ya' : 'ya solo'} disabled={!total} onClick={() => setVista('datos')}>
            <span>{total ? `Comprar${escoge ? ` ${cuantos(n)}` : ''}` : 'Escoge un número para comprar'}</span>
            {total > 0 && <span>{pesos(total)}</span>}
          </button>
        </div>
      )}
    </div>
  )
}

export default function Demo() {
  return (
    <section id="demo" className="bg-ink py-20 text-white lg:py-28" aria-labelledby="demo-titulo">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
          <SectionHead dark id="demo-titulo" title={"Al azar o escogidos. Tú\u00a0decides."}>
            Es la misma compra que verán tus clientes. Siempre pueden llevar números al azar y, si tú lo activas en la rifa, también escoger los suyos.
          </SectionHead>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <Tienda />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className="text-[14px] text-white/70">Es una prueba, no se cobra nada.</p>
            <a href={waLink('Hola, probé la demo y quiero una página de rifas así para mi negocio.')} target="_blank" rel="noopener noreferrer" className="link text-[15px]">Quiero una así</a>
          </div>
        </div>
      </div>
    </section>
  )
}
