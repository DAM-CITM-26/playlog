//Es la memoria de la biblioteca de toda la app. Hace 3 cosas:

//Guarda la lista de juegos que el usuario ha marcado (Jugado, Jugando o Quiero jugar).
//Hace que esa lista no se pierda al cerrar la app: la guarda en el navegador (localStorage) cada vez que cambia, y la recupera al volver a abrir.
//Deja que cualquier pantalla use esa lista: la ficha para marcar juegos y la pantalla Biblioteca para enseñarlos.


import { useEffect, useState } from 'react'
import { BibliotecaContext } from './biblioteca-context'
import { actualizarEntrada, buscarEntrada } from '../utils/biblioteca'


//Nombre del cajón del navegador (localStorage) donde guardaremos la lista de juegos marcados
const CLAVE = 'playlog-biblioteca' //El nombre con el que se guarda en el movil

//Lee lo guardado en el movil. La primera vez no hay nada y devuelve una lista vacia
//Es para que se gurades lo qe hagas con el tiempo
function cargar() {

  const guardado = localStorage.getItem(CLAVE)
  return guardado ? JSON.parse(guardado) : []
}

//El Provider guarda la biblioteca y se la da a toda la app
//Provider: un componente que guarda la lista de juegos marcados y la comparte con todas las pantallas.
export default function BibliotecaProvider({ children }) {
    //Lista de juegos marcados
  const [biblioteca, setBiblioteca] = useState(cargar) //Con la funcion, cargar() solo se llama la primera vez

  //Cada vez que cambia la biblioteca, se guarda en el movil
  //Guardar en el cajón cada vez que cambia la lista.
  useEffect(() => {
    localStorage.setItem(CLAVE, JSON.stringify(biblioteca))
  }, [biblioteca])
  //Ese [biblioteca] le dice a React: "ejecuta este efecto cada vez que biblioteca cambie"
  
  //Lo que pueden usar las pantallas con useContext
  const valor = {
    biblioteca,
    buscar: (juegoId) => buscarEntrada(biblioteca, juegoId),
    actualizar: (juego, cambios) => setBiblioteca((anterior) => actualizarEntrada(anterior, juego, cambios)),
  }
  //actualizar sirve para cambiar la biblioteca que guarda el Provider. 
  // Al cambiarla, el Context se la pasa actualizada a todas las pantallas y el useEffect la guarda en localStorage

  return (
    <BibliotecaContext.Provider value={valor}>
      {children}
    </BibliotecaContext.Provider>
  )
}