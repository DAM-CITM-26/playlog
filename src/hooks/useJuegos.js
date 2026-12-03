import { useEffect, useState } from 'react'
import { pedirJuegos } from '../data/api' //La funcion de api.js que pide todos los juegos a freetogame
import { useConexion } from './useConexion' //Nos dice si hay internet o no


export function useJuegos(orden) {
  const [juegos, setJuegos] = useState([]) //Aqui guardamos los juegos cuando lleguen. Empieza como lista vacia
  const [cargando, setCargando] = useState(true) //Empieza en true porque nada mas abrir la pantalla ya estamos cargando
  const [error, setError] = useState(null) //null = no hay error. Si algo falla aqui guardamos el mensaje
  const [intento, setIntento] = useState(0) //Un contador. Cada vez que sube, se vuelven a pedir los juegos (para Reintentar)
  const enLinea = useConexion() //true si hay internet. Cuando cambia, la pantalla se vuelve a pintar

  //useEffect sirve para hacer cosas "de fuera" de React, como pedir datos a internet
  //Lo de dentro se ejecuta despues de pintar, por eso el usuario ya ve "Cargando juegos…" mientras esperamos
  useEffect(() => {
    if (!enLinea) return //Sin internet ni lo intentamos: la pantalla ya enseña "Sin conexión"

    let cancelado = false //Si el usuario se va a otra pestaña antes de que lleguen los juegos, esto pasa a true

    async function cargar() { //Es async porque hay que esperar a que conteste internet
      try { //"Intenta hacer esto"
        const lista = await pedirJuegos(orden) //await = esperamos aqui hasta que freetogame conteste
        if (!cancelado) {
          setJuegos(lista) //Si seguimos en la pantalla, guardamos los juegos
          setError(null) //Y quitamos el error si venia de un fallo anterior
        }
      } catch { //"Si algo ha fallado dentro del try"
        if (!cancelado) setError('No se han podido cargar los juegos.') //Sin internet, api caida o bloqueada: guardamos el mensaje
      } finally { //"Esto se hace siempre al final, haya ido bien o mal"
        if (!cancelado) setCargando(false) //Ya no esta cargando
      }
    }

    cargar() //Hasta aqui solo habiamos creado la funcion, ahora la ejecutamos de verdad

    //Lo que devuelve un useEffect es su "limpieza"
    //React la ejecuta cuando salimos de la pantalla: asi no guardamos datos que llegan tarde
    return () => {
      cancelado = true
    }
   }, [orden, intento, enLinea]) //Dependencias: el efecto se ejecuta al abrir la pantalla, si cambia el orden, al pulsar Reintentar (intento) y cuando vuelve internet (enLinea)
  //Lo que pasa cuando el usuario pulsa el boton Reintentar
  function reintentar() {
    setError(null) //Quitamos el error de la pantalla
    setCargando(true) //Volvemos a enseñar "Cargando juegos…"
    setIntento((anterior) => anterior + 1) //Subimos el contador, y como intento esta en las dependencias el useEffect vuelve a pedir los juegos
  }

  //sinConexion: si es true la pantalla enseña el aviso y ninguna tarjeta, aunque ya tuvieramos juegos cargados
  return { juegos, cargando, error, sinConexion: !enLinea, reintentar } //Todo lo que necesitan Tendencia y Catalogo
}