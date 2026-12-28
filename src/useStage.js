import { useEffect, useRef } from 'react'

// Escenario fijo dentro de una pista alta: avisa en qué paso va (0 a steps) según lo bajado.
// En la versión simple (sin pista) no avisa nada.
export default function useStage(steps, onMove) {
  const track = useRef(null)
  const stage = useRef(null)
  const move = useRef(onMove)
  move.current = onMove

  useEffect(() => {
    const update = () => {
      const { top, height } = track.current.getBoundingClientRect()
      const room = height - stage.current.offsetHeight
      if (room > 1) move.current(Math.max(0, ((64 - top) / room) * steps))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [steps])

  return [track, stage]
}
