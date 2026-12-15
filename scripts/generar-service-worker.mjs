import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const carpetaDist = fileURLToPath(new URL('../dist/', import.meta.url))
const plantilla = await readFile(new URL('./service-worker.js', import.meta.url), 'utf8')

async function listarArchivos(carpeta, prefijo = '') {
  const entradas = await readdir(carpeta, { withFileTypes: true })
  const archivos = []

  for (const entrada of entradas) {
    const ruta = `${prefijo}${entrada.name}`
    if (entrada.isDirectory()) {
      archivos.push(...await listarArchivos(join(carpeta, entrada.name), `${ruta}/`))
    } else if (entrada.isFile() && ruta !== 'sw.js' && !ruta.endsWith('.map')) {
      archivos.push(ruta)
    }
  }

  return archivos.sort()
}

const archivos = await listarArchivos(carpetaDist)
if (!archivos.includes('index.html')) {
  throw new Error('Primero hay que compilar la aplicacion con Vite.')
}

const huella = createHash('sha256').update(plantilla)
for (const archivo of archivos) {
  huella.update(archivo).update(await readFile(join(carpetaDist, archivo)))
}

const version = huella.digest('hex').slice(0, 16)
const codigo = plantilla
  .replace('__VERSION__', version)
  .replace("'__ARCHIVOS__'", JSON.stringify(archivos.map((archivo) => `./${archivo}`), null, 2))

await writeFile(join(carpetaDist, 'sw.js'), codigo)
