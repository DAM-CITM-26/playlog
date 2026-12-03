export function ordenarPorTendencia(juegos) { //Cojemos el juegos.js de datos
    return[...juegos].sort((a, b) => b.tendencia -a.tendencia)//Hacemos una copia de la lista ([...juegos])
}//Con la funcion .sort lo que hacemos sera ordenar los juegos. Para eso se restara la tendecia de un juego con el de otro, si da postivo ira delante, en el caso contrario ira detras.

export function filtrarJuegos(juegos, {plataforma, genero}){ //De la lista juegos cojemos las variables de plataforma y genero
    return juegos.filter( //filter() es una funcion que crea una lista nueva con todas las variables que devuelven true
        (juego) => //Cada elemento de la lista le llama juego
            (plataforma === 'Todas' || juego.plataformas.includes(plataforma)) && // Se muestra el juego si se pulsa "Plataformas: Todas" o Si incluye la plataforma selecionada
            (genero === 'Todos' || juego.genero === genero), //Lo mismo pero con el genero
    ) 
}

// Busca dentro del catálogo ya cargado: los juegos cuyo título contiene el texto (sin mirar mayúsculas)
export function buscarJuegos(juegos, texto) { //Juegos es la lista. Textp es lo que pone el usuario
  const buscado = texto.trim().toLowerCase() //quitamos los espacios y lo pasamos a minusculas
  return juegos.filter((juego) => juego.titulo.toLowerCase().includes(buscado))//Recorre la lista y mira los que cumplen la condicion
}

// Convierte un juego tal como llega de FreeToGame a nuestro modelo (docs/datos.md)
//Freetogame manda los generos en ingles: los que tenemos claros los pasamos a español
//Si llega uno que no esta aqui, lo dejamos tal cual
const GENEROS_EN_ESPANOL = {
  Strategy: 'Estrategia',
  Sports: 'Deportes',
  Racing: 'Carreras',
  Fighting: 'Lucha',
  'Card Game': 'Cartas',
  'Action RPG': 'RPG de acción',
  ARPG: 'RPG de acción',
  Fantasy: 'Fantasía',
}

//Freetogame dice "PC (Windows)" y "Web Browser": lo dejamos en PC y Navegador para los chips
const PLATAFORMAS_EN_ESPANOL = {
  'PC (Windows)': 'PC',
  'Web Browser': 'Navegador',
}

// Convierte un juego tal como llega de FreeToGame a nuestro modelo (docs/datos.md)
export function adaptarJuego(juegoApi) {
  return {
    id: juegoApi.id,
    titulo: juegoApi.title,
    plataformas: juegoApi.platform
      .split(',') //"PC (Windows), Web Browser" -> ["PC (Windows)", " Web Browser"]
      .map((plataforma) => plataforma.trim()) //quitamos los espacios
      .map((plataforma) => PLATAFORMAS_EN_ESPANOL[plataforma] ?? plataforma), //y lo pasamos a español
    genero: GENEROS_EN_ESPANOL[juegoApi.genre] ?? juegoApi.genre, //?? = si no esta en la lista, el original
    valoracionMedia: null,
    tendencia: null,
    descripcion: juegoApi.short_description,
    imagen: juegoApi.thumbnail,
  }
}

//Freetogame nos da los juegos ya ordenados de mas a menos popular, pero sin numero de tendencia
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
    veces[juego.genero] = (veces[juego.genero] ?? 0) + 1
  }
  return Object.keys(veces) //Los nombres de los generos
    .sort((a, b) => veces[b] - veces[a]) //De mas a menos veces
    .slice(0, cantidad) //Nos quedamos con los primeros
}