import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { site, waLink } from '../config'

const links = [
  { href: '#funciones', label: 'Funciones' },
  { href: '#demo', label: 'Demo' },
  { href: '#planes', label: 'Planes' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#preguntas', label: 'Preguntas' },
]

// Logo: boleta de rifa sobre fondo rojo
export function Logo({ light = false }) {
  return (
    <span className={`flex items-center gap-2.5 ${light ? 'text-white' : 'text-ink'}`}>
      <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
        <rect width="64" height="64" rx="12" fill="#C2311E" />
        <g fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M16 21H48a3 3 0 0 1 3 3v4.5a3.5 3.5 0 0 0 0 7V40a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3v-4.5a3.5 3.5 0 0 0 0-7V24a3 3 0 0 1 3-3Z" />
          <path d="M42 25v14" strokeDasharray="2.4 3.4" />
        </g>
      </svg>
      <span className="display text-[24px] leading-none">{site.brand}</span>
    </span>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  // Resalta en el menú la sección que se está viendo
  useEffect(() => {
    const secs = links.map((l) => document.querySelector(l.href)).filter(Boolean)
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive('#' + e.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    secs.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 16)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-canvas transition-[border-color] duration-200 ${scrolled || open ? 'border-b border-ink/10' : 'border-b border-transparent'}`}>
      <nav aria-label="Principal" className="wrap flex h-16 items-center justify-between">
        <a href="#inicio" aria-label={`${site.brand}, inicio`}><Logo /></a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} aria-current={active === l.href ? 'true' : undefined}
                className={`text-[15px] transition-colors duration-150 ${active === l.href ? 'font-semibold text-ink' : 'text-ink-mute hover:text-ink'}`}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-dark !px-5 !py-2.5 !text-[14px]">Cotizar</a>
          </li>
        </ul>

        <button onClick={() => setOpen(!open)} className="-mr-2 grid h-10 w-10 place-items-center lg:hidden" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="wrap pb-6 lg:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="display block border-b border-ink/10 py-3 text-[28px]">{l.label}</a>
          ))}
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-brand mt-5 w-full">Cotizar por WhatsApp</a>
        </div>
      )}
    </header>
  )
}
