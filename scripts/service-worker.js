// Esta plantilla se completa automaticamente durante el build.
const VERSION = '__VERSION__'
const ARCHIVOS = '__ARCHIVOS__'
const ALCANCE = self.registration.scope
const PREFIJO = `playlog-${new URL(ALCANCE).pathname}-`
const NOMBRE_CACHE = `${PREFIJO}${VERSION}`
const URL_INICIO = new URL('index.html', ALCANCE).href
const URL_ARCHIVOS = ARCHIVOS.map((archivo) => new URL(archivo, ALCANCE).href)

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches.open(NOMBRE_CACHE).then((cache) => cache.addAll(
      URL_ARCHIVOS.map((url) => new Request(url, { cache: 'reload' })),
    )),
  )
})

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((nombres) => Promise.all(
        nombres
          .filter((nombre) => nombre.startsWith(PREFIJO) && nombre !== NOMBRE_CACHE)
          .map((nombre) => caches.delete(nombre)),
      ))
      .then(() => self.clients.claim()),
  )
})

async function cargarArchivo(url) {
  const cache = await caches.open(NOMBRE_CACHE)
  const guardado = await cache.match(url)
  return guardado ?? fetch(url)
}

self.addEventListener('fetch', (evento) => {
  const peticion = evento.request
  const url = new URL(peticion.url)

  if (peticion.method !== 'GET' || !url.href.startsWith(ALCANCE)) return

  const esInicio = url.pathname === new URL(ALCANCE).pathname ||
    url.pathname === new URL(URL_INICIO).pathname

  if (peticion.mode === 'navigate' && esInicio) {
    evento.respondWith(cargarArchivo(URL_INICIO))
  } else if (URL_ARCHIVOS.includes(url.href)) {
    evento.respondWith(cargarArchivo(url.href))
  }
})
