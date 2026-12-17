import { adaptarJuego, ponerTendencia } from '../utils/juegos'

//Hablamos con internet: los juegos vienen de RAWG (https://rawg.io/apidocs)
const URL_API = 'https://api.rawg.io/api'

//La clave no se escribe aqui: en local sale de .env.local y en GitHub Pages del secret VITE_RAWG_KEY
const CLAVE = import.meta.env.VITE_RAWG_KEY

//cache: 'no-store' = el navegador no guarda ni reutiliza la respuesta: cada vez se pide a la api de verdad
//Asi, sin internet no salen juegos "viejos"
const SIN_CACHE = { cache: 'no-store' }

//RAWG da los juegos por paginas. Pedimos 40 por pagina, de mas a menos populares (ordering=-added)
async function pedirPagina(pagina) {
  const respuesta = await fetch(`${URL_API}/games?key=${CLAVE}&ordering=-added&page_size=40&page=${pagina}`, SIN_CACHE)
  if (!respuesta.ok) {
    throw new Error('No se han podido cargar los juegos.') //if si hay un error
  }
  const datos = await respuesta.json() //convierte el texto que ha llegado en un objeto de JavaScript
  return datos.results //La lista de juegos viene dentro de "results"
}

//Con orden = 'popularity' (Home) basta la pagina 1. Sin orden (Buscador) pedimos 3 paginas: 120 juegos
export async function pedirJuegos(orden) {
  const paginas = orden === 'popularity' ? [1] : [1, 2, 3]
  const listas = await Promise.all(paginas.map(pedirPagina)) //Promise.all pide todas a la vez y espera a que lleguen
  const juegos = listas.flat().map(adaptarJuego) //.flat() junta las paginas en una sola lista
  return orden === 'popularity' ? ponerTendencia(juegos) : juegos //Si es la lista de populares, les ponemos su tendencia
}

//Busca en todo RAWG por el titulo (lo usa el Buscador, con useBusqueda)
//encodeURIComponent prepara el texto para ir en una direccion: "elden ring" -> "elden%20ring"
export async function pedirBusqueda(texto) {
  const respuesta = await fetch(`${URL_API}/games?key=${CLAVE}&search=${encodeURIComponent(texto)}&search_precise=true&page_size=40`, SIN_CACHE)
  if (!respuesta.ok) {
    throw new Error('No se ha podido buscar.')
  }
  const datos = await respuesta.json()
  return datos.results
    .sort((a, b) => b.added - a.added) //added = cuanta gente lo tiene: los mas conocidos, primero
    .map(adaptarJuego)
}

//Pide UN solo juego por su id (lo usa la ficha /juego/:id)
//Si el juego no existe devolvemos null, y la ficha enseñara "no encontrado"
export async function pedirJuego(id) {
  const respuesta = await fetch(`${URL_API}/games/${id}?key=${CLAVE}`, SIN_CACHE)
  if (respuesta.status === 404) return null //404 quiere decir que ese juego no existe
  if (!respuesta.ok) {
    throw new Error('No se ha podido cargar el juego.') //Cualquier otro fallo (servidor caido...) lo tratamos como error
  }
  const datos = await respuesta.json()
  return adaptarJuego(datos) //Lo pasamos a nuestro modelo (titulo, genero...) igual que con la lista
}
