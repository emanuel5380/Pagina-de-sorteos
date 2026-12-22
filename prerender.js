// Inserta el HTML renderizado de React dentro de dist/index.html
// para que Google y las redes vean todo el contenido sin ejecutar JavaScript.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const dir = path.dirname(fileURLToPath(import.meta.url))
const indexPath = path.join(dir, 'dist', 'index.html')
const { render } = await import(pathToFileURL(path.join(dir, 'dist-ssr', 'entry-server.js')).href)

// El CSS va dentro del HTML y las fuentes de la primera pantalla se piden de una vez:
// así nada bloquea el primer pintado.
const cssTag = /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/
const inlineCss = (html) => {
  const match = html.match(cssTag)
  if (!match) throw new Error('No se encontró el CSS en dist/index.html')
  const css = fs.readFileSync(path.join(dir, 'dist', match[1]), 'utf-8')
  const preload = ['archivo-800', 'geist-400'].map((name) => {
    const url = css.match(new RegExp(`/assets/${name}[^)"']+\\.woff2`))
    if (!url) throw new Error(`No se encontró la fuente ${name}`)
    return `<link rel="preload" href="${url[0]}" as="font" type="font/woff2" crossorigin>`
  })
  return html.replace(cssTag, () => `${preload.join('\n    ')}\n    <style>${css}</style>`)
}

const html = inlineCss(fs.readFileSync(indexPath, 'utf-8')).replace('<!--app-html-->', () => render())
fs.writeFileSync(indexPath, html)
fs.rmSync(path.join(dir, 'dist-ssr'), { recursive: true, force: true })
console.log('✓ Pre-renderizado listo: dist/index.html')
