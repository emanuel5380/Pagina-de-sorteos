import { site } from '../config'
import { Logo } from './Navbar'

export default function Footer() {
  const socials = [['Instagram', site.instagram], ['Facebook', site.facebook], ['TikTok', site.tiktok]].filter(([, u]) => u)
  return (
    <footer className="bg-ink py-14 text-[14px] text-white/60">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo light />
          <p className="mt-4">Diseño y desarrollo de páginas web para rifas y sorteos online en {site.city} y toda {site.countryName}.</p>
        </div>
        <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6 gap-y-2">
          <a href="#funciones" className="hover:text-white">Funciones</a>
          <a href="#planes" className="hover:text-white">Planes</a>
          <a href="#preguntas" className="hover:text-white">Preguntas</a>
          {socials.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener noreferrer" className="hover:text-white">{n}</a>)}
        </nav>
      </div>
      <div className="wrap mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] sm:flex-row sm:justify-between">
        <span>© 2026 {site.brand}</span>
        <span>Toda rifa requiere autorización de la alcaldía o Coljuegos</span>
      </div>
    </footer>
  )
}
