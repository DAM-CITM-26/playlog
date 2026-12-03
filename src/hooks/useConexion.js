import { useEffect, useState } from 'react'

//Nos dice si ahora mismo hay internet (true) o no (false)
//navigator.onLine es lo que sabe el navegador, y los eventos online/offline avisan cuando cambia
//Lo usan useJuegos y useJuego: sin conexion la pantalla enseña "Sin conexión" y ninguna tarjeta
export function useConexion() {
  const [enLinea, setEnLinea] = useState(navigator.onLine) //Empezamos con lo que dice el navegador

  //Escuchar eventos de la ventana es algo "de fuera" de React, por eso va en un useEffect
  useEffect(() => {
    function alConectar() {
      setEnLinea(true) //Ha vuelto internet
    }
    function alDesconectar() {
      setEnLinea(false) //Se ha ido internet
    }

    window.addEventListener('online', alConectar)
    window.addEventListener('offline', alDesconectar)

    //Limpieza: al salir de la pantalla dejamos de escuchar
    return () => {
      window.removeEventListener('online', alConectar)
      window.removeEventListener('offline', alDesconectar)
    }
  }, []) //[] = solo nos apuntamos a los eventos una vez, al abrir la pantalla

  return enLinea
}
