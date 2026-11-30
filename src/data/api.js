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