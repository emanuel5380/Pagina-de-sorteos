// Inserta el HTML renderizado de React dentro de dist/index.html
// para que Google y las redes vean todo el contenido sin ejecutar JavaScript.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const dir = path.dirname(fileURLToPath(import.meta.url))
const indexPath = path.join(dir, 'dist', 'index.html')
const { render } = await import(pathToFileURL(path.join(dir, 'dist-ssr', 'entry-server.js')).href)

const html = fs.readFileSync(indexPath, 'utf-8').replace('<!--app-html-->', render())
fs.writeFileSync(indexPath, html)
fs.rmSync(path.join(dir, 'dist-ssr'), { recursive: true, force: true })
console.log('✓ Pre-renderizado listo: dist/index.html')
