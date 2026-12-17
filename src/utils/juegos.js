export function ordenarPorTendencia(juegos) { //Cojemos el juegos.js de datos
    return[...juegos].sort((a, b) => b.tendencia -a.tendencia)//Hacemos una copia de la lista ([...juegos])
}//Con la funcion .sort lo que hacemos sera ordenar los juegos. Para eso se restara la tendecia de un juego con el de otro, si da postivo ira delante, en el caso contrario ira detras.

export function filtrarJuegos(juegos, {plataforma, genero}){ //De la lista juegos cojemos las variables de plataforma y genero
    return juegos.filter( //filter() es una funcion que crea una lista nueva con todas las variables que devuelven true
        (juego) => //Cada elemento de la lista le llama juego
            (plataforma === 'Todas' || juego.plataformas.includes(plataforma)) && // Se muestra el juego si se pulsa "Plataformas: Todas" o Si incluye la plataforma selecionada
            (genero === 'Todos' || juego.genero.includes(genero)), //Lo mismo pero con el genero. Con includes, "Acción / RPG" sale en Acción y en RPG
    ) 
}

//Quita mayusculas, acentos y signos: asi "baldurs gate" encuentra "Baldur's Gate" y "counter strike", "Counter-Strike"
function simplificar(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD') //separa la letra de su acento: "é" -> "e" + "´"
    .replace(/[\u0300-\u036f'’]/g, '') //borra los acentos y los apostrofes
    .replace(/[^\p{L}\p{N}]+/gu, ' ') //lo que no sea letra o numero pasa a ser un espacio
    .trim()
}

// Busca dentro del catálogo ya cargado: los juegos cuyo título contiene el texto (sin mirar mayúsculas)
export function buscarJuegos(juegos, texto) { //Juegos es la lista. Textp es lo que pone el usuario
  const buscado = simplificar(texto)
  return juegos.filter((juego) => simplificar(juego.titulo).includes(buscado))//Recorre la lista y mira los que cumplen la condicion
}

//RAWG manda los generos en ingles: los pasamos a español
//Si llega uno que no esta aqui, lo dejamos tal cual
const GENEROS_EN_ESPANOL = {
  Action: 'Acción',
  Adventure: 'Aventura',
  Strategy: 'Estrategia',
  Sports: 'Deportes',
  Racing: 'Carreras',
  Fighting: 'Lucha',
  Simulation: 'Simulación',
  Puzzle: 'Puzle',
  Platformer: 'Plataformas',
  'Massively Multiplayer': 'Multijugador',
  Family: 'Familiar',
  'Board Games': 'Juegos de mesa',
  Card: 'Cartas',
  Educational: 'Educativo',
}

//Lo mismo con las plataformas
const PLATAFORMAS_EN_ESPANOL = {
  'Apple Macintosh': 'Mac',
  Web: 'Navegador',
}

// Convierte un juego tal como llega de RAWG a nuestro modelo (docs/datos.md)
export function adaptarJuego(juegoApi) {
  const generos = (juegoApi.genres ?? []).map(({ name }) => GENEROS_EN_ESPANOL[name] ?? name) //?? = si no esta en la lista, el original
  const plataformas = (juegoApi.parent_platforms ?? []).map(({ platform }) => PLATAFORMAS_EN_ESPANOL[platform.name] ?? platform.name)

  return {
    id: juegoApi.id,
    titulo: juegoApi.name,
    plataformas,
    genero: generos.join(' / ') || 'Otros', //["Acción", "RPG"] -> "Acción / RPG"
    valoracionMedia: juegoApi.rating || null, //RAWG pone 0 cuando nadie lo ha votado
    tendencia: null,
    descripcion: juegoApi.description_raw ?? '', //Solo llega al pedir UN juego, no en la lista
    imagen: juegoApi.background_image?.replace('/media/', '/media/crop/600/400/') ?? null, //Pedimos la imagen recortada, que pesa menos
  }
}

//RAWG nos da los juegos ya ordenados de mas a menos popular, pero sin numero de tendencia
//Le ponemos uno segun la posicion: el primero el numero mas alto, el ultimo un 1
//Asi ordenarPorTendencia y el "#1, #2..." siguen funcionando igual que en el Sprint 1
export function ponerTendencia(juegos) {
  return juegos.map((juego, indice) => ({ ...juego, tendencia: juegos.length - indice })) //...juego copia el juego y le cambiamos solo la tendencia
}

//Los "cantidad" primeros juegos, de mas a menos tendencia (para la pantalla Tendencia)
export function masPopulares(juegos, cantidad) {
  return ordenarPorTendencia(juegos).slice(0, cantidad) //slice coge desde el 0 hasta cantidad
}

//Las plataformas que salen en los juegos, sin repetir (para los chips de plataforma)
export function plataformasDisponibles(juegos) {
  const todas = juegos.flatMap((juego) => juego.plataformas) //Juntamos todas las listas de plataformas en una
  return [...new Set(todas)] //new Set quita los repetidos y [...] lo vuelve a hacer lista
}

//Los generos que mas se repiten, como mucho "cantidad" (para los chips de genero)
export function generosPrincipales(juegos, cantidad) {
  const veces = {} //Contamos cuantas veces sale cada genero, ej: { Shooter: 40, MMORPG: 35 }
  for (const juego of juegos) {
    for (const genero of juego.genero.split(' / ')) { //"Acción / RPG" cuenta para los dos
      veces[genero] = (veces[genero] ?? 0) + 1
    }
  }
  return Object.keys(veces) //Los nombres de los generos
    .sort((a, b) => veces[b] - veces[a]) //De mas a menos veces
    .slice(0, cantidad) //Nos quedamos con los primeros
}

//Una imagen para cada genero (las baldosas del Buscador), sin repetir ninguna
//Por cada genero coge el primer juego que lo tenga y cuya imagen no hayamos usado ya
export function portadasDeGeneros(juegos, generos) {
  const usadas = []
  return generos.map((genero) => {
    const imagen = juegos.find((juego) => juego.genero.includes(genero) && !usadas.includes(juego.imagen))?.imagen
    usadas.push(imagen)
    return { genero, imagen }
  })
}

//Junta dos listas de juegos sin repetir los que ya estaban
export function juntarJuegos(juegos, otros) {
  const nuevos = otros.filter((otro) => !juegos.some((juego) => juego.id === otro.id))
  return [...juegos, ...nuevos]
}
