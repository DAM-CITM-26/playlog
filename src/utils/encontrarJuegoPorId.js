// Localiza un juego por su ID sin modificar la lista original.
export function encontrarJuegoPorId(juegos, id) {
  return juegos.find((juego) => String(juego.id) === String(id))
}
