import { useEffect, useState } from 'react'
import { pedirJuego } from '../data/api' //La funcion de api.js que pide UN juego por su id

//Es el mismo hook que useJuegos, pero para la ficha: pide un solo juego por su id
//Ademas de cargando y error, nos dice si el juego no existe (noExiste)
export function useJuego(id) {
  const [juego, setJuego] = useState(null) //Aqui guardamos el juego cuando llegue. null = todavia no hay juego
  const [cargando, setCargando] = useState(true) //Al abrir la ficha ya esta cargando
  const [error, setError] = useState(null) //El mensaje si algo falla
  const [intento, setIntento] = useState(0) //El contador para Reintentar, igual que en useJuegos

  useEffect(() => {
    let cancelado = false //Por si el usuario se va antes de que llegue el juego

    async function cargar() {
      try {
        const encontrado = await pedirJuego(id) //Esperamos a freetogame. Si el juego no existe nos llega null
        if (!cancelado) setJuego(encontrado) //Guardamos lo que llegue (el juego o null)
      } catch {
        if (!cancelado) setError('No se ha podido cargar el juego.') //Si falla la peticion guardamos el error
      } finally {
        if (!cancelado) setCargando(false) //Ya ha terminado de cargar
      }
    }

    cargar() //Ejecutamos la funcion

    return () => { //Limpieza al salir de la ficha
      cancelado = true
    }
  }, [id, intento]) //Se vuelve a pedir si cambia el id de la direccion (otro juego) o si pulsamos Reintentar

  function reintentar() { //Igual que en useJuegos
    setError(null)
    setCargando(true)
    setIntento((anterior) => anterior + 1)
  }

  //Si ya ha terminado de cargar, no hay error y aun asi no tenemos juego, es que ese juego no existe
  const noExiste = !cargando && !error && juego === null

  return { juego, cargando, error, noExiste, reintentar } //Todo lo que necesita la pantalla de la ficha
}