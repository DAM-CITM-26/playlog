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
export function adaptarJuego(juegoApi) {
  return {
    id: juegoApi.id,
    titulo: juegoApi.title,
    plataformas: juegoApi.platform.split(',').map((plataforma) => plataforma.trim()),
    genero: juegoApi.genre,
    valoracionMedia: null,
    tendencia: null,
    descripcion: juegoApi.short_description,
    imagen: juegoApi.thumbnail,
  }
}