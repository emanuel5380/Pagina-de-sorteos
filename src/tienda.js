// Rifa de ejemplo con las mismas reglas de la tienda real (sistema-rifas): paquetes, ahorro,
// números bendecidos, hasta 20 escogidos y el resto al azar. Todo pasa en el navegador; no cobra ni guarda nada.
export const RIFA = {
  titulo: 'Camioneta + moto 0 km',
  digitos: 4,
  precio: 5000,
  min: 1,
  max: 500,
  popular: 10,
  vendido: 62,
  paquetes: [[1, 5000], [3, 15000], [10, 45000], [30, 125000], [100, 390000], [500, 1950000]],
  bendecidos: [
    { numero: 777, nombre: 'Bono de $200.000' },
    { numero: 2580, nombre: 'Bono de $200.000' },
    { numero: 4321, nombre: 'Bono de $200.000', ganador: 'Laura G.' },
  ],
}
export const ESCOGE_MAX = 20
const TODOS = 10 ** RIFA.digitos

export const pesos = (n) => '$' + n.toLocaleString('es-CO')
export const cifras = (n) => String(n).padStart(RIFA.digitos, '0')
export const cuantos = (n) => (n === 1 ? '1 número' : `${n.toLocaleString('es-CO')} números`)
export const totalDe = (n) => RIFA.paquetes.find(([c]) => c === n)?.[1] ?? n * RIFA.precio
export const vendidoCon = (comprados) => Math.round(RIFA.vendido + (comprados / TODOS) * 100)

/** Lo que dice al lado de "¿Cuántos quieres?": un paquete mejor, lo que ahorra o el precio de cada uno. */
export function consejo(n) {
  const total = totalDe(n), ahorra = n * RIFA.precio - total
  const mejor = RIFA.paquetes.findLast?.(([c, vale]) => c > n && vale <= total)
  if (mejor) return { texto: `Lleva ${mejor[0]} por ${pesos(mejor[1])}` }
  return ahorra > 0 ? { texto: `Ahorras ${pesos(ahorra)}`, ahorro: true } : { texto: `${pesos(RIFA.precio)} cada número` }
}

export const esBendecido = (n) => RIFA.bendecidos.some((b) => b.numero === n)
// Vendidos de mentiras: siempre los mismos, repartidos por toda la rifa
const vendido = (n) => {
  let h = Math.imul(n + 1, 2654435761)
  h = Math.imul(h ^ (h >>> 15), 2246822519)
  return ((h ^ (h >>> 13)) >>> 0) % 100 < RIFA.vendido
}
const quedaLibre = (n, mios) => !mios.has(n) && (esBendecido(n) ? !RIFA.bendecidos.find((b) => b.numero === n).ganador : !vendido(n))
/** Un bendecido no se puede escoger: solo sale al azar. */
export const sePuedeEscoger = (n, mios) => quedaLibre(n, mios) && !esBendecido(n)

const alguno = () => Math.floor(Math.random() * TODOS)
export function proponer(mios, cuantas = 6) {
  const r = new Set()
  while (r.size < cuantas) { const n = alguno(); if (sePuedeEscoger(n, mios)) r.add(n) }
  return [...r]
}
/** Primero los que terminan igual, después los vecinos. */
export function parecidos(numero, mios) {
  const r = []
  for (let d = 1; d <= 40 && r.length < 6; d++)
    for (const n of [numero - 10 * d, numero + 10 * d, numero - d, numero + d])
      if (r.length < 6 && n >= 0 && n < TODOS && !r.includes(n) && sePuedeEscoger(n, mios)) r.push(n)
  return r
}
export function sortear(cantidad, mios, elegidos = []) {
  const r = new Set(elegidos)
  while (r.size < cantidad) { const n = alguno(); if (quedaLibre(n, mios)) r.add(n) }
  return [...r]
}
