import { adaptarJuego } from '../utils/juegos'

//Hablamos con iternet, usaremos la basde de freetogame
const URL_API = 'https://www.freetogame.com/api'


export async function pedirJuegos() { //Funcion para conectar con internet
  const respuesta = await fetch(`${URL_API}/games`) //Hacemos la peticion a freetogame
  if (!respuesta.ok) {
    throw new Error('No se han podido cargar los juegos.') //if si hay un error
  }
  const datos = await respuesta.json() //convierte el texto que ha llegado en una lista de objetos de JavaScript
  return datos.map(adaptarJuego)
}

//.map(adaptarJuego) pasa cada juego por adaptarJuego (juegos.js) y crea una lista nueva con el resultado:

//[{ id: 540, titulo: "Overwatch 2", genero: "Shooter", plataformas: ["PC (Windows)"], descripcion: "...", imagen: "..." }, ...]

//Pide UN solo juego a freetogame, por su id (lo usa la ficha /juego/:id)
//Si el juego no existe devolvemos null, y la ficha enseñara "no encontrado"
export async function pedirJuego(id) {
  const respuesta = await fetch(`${URL_API}/game?id=${id}`) //Ej: si id es 517 pide https://www.freetogame.com/api/game?id=517
  if (respuesta.status === 404) return null //404 quiere decir que ese juego no existe
  if (!respuesta.ok) {
    throw new Error('No se ha podido cargar el juego.') //Cualquier otro fallo (servidor caido...) lo tratamos como error
  }
  const datos = await respuesta.json() //La respuesta llega como texto, la pasamos a un objeto de JavaScript
  if (datos.status === 0) return null //Freetogame a veces dice que no existe asi, con status 0
  return adaptarJuego(datos) //Lo pasamos a nuestro modelo (titulo, genero...) igual que con la lista
}