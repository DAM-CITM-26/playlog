//Los tres estados que puede tener un juego en mi biblioteca
export const ESTADOS = ['Jugado', 'Jugando', 'Quiero jugar']

//Busca en la biblioteca la entrada de un juego. Si no esta, devuelve undefined
export function buscarEntrada(biblioteca, juegoId) {
  return biblioteca.find((entrada) => entrada.juegoId === juegoId)
}

//Devuelve una biblioteca NUEVA con el juego actualizado (no toca la que recibe)
//Si el juego no estaba, lo añade; si ya estaba, lo cambia sin repetirlo
export function actualizarEntrada(biblioteca, juego, cambios) {
  //Miramos si el juego ya estaba en la biblioteca
  let actual = buscarEntrada(biblioteca, juego.id)

  //Si no estaba, le creamos una ficha nueva
  if (actual === undefined) {
    actual = {
      juegoId: juego.id,
      titulo: juego.titulo,
      genero: juego.genero,
      imagen: juego.imagen,
      plataformas: juego.plataformas,
      estado: 'Quiero jugar',
      valoracion: 0,
      resena: '',
    }
  }

  //Quitamos el juego de la lista (para no repetirlo)
  const sinElJuego = biblioteca.filter((entrada) => entrada.juegoId !== juego.id)

  //Devolvemos la lista con el juego otra vez, con los cambios puestos encima
  return [...sinElJuego, { ...actual, ...cambios }]
}


//Cuando el usuario pulse "Todos", no flitrara nada
export function filtrarPorEstado(biblioteca, estado) {
  if (estado === 'Todos') return biblioteca
  return biblioteca.filter((entrada) => entrada.estado === estado)
}

//Los ultimos juegos que he tocado, del mas nuevo al mas viejo (para "Recientes" en la Home)
//actualizarEntrada siempre deja el ultimo al final de la lista, por eso cogemos el final y le damos la vuelta
export function recientes(biblioteca, cantidad) {
  return biblioteca.slice(-cantidad).reverse()
}
