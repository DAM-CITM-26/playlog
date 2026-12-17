import { useEffect, useState } from 'react'
import { pedirBusqueda } from '../data/api'

//Busca en todo RAWG lo que escribe el usuario. Asi encontramos juegos que no estan entre los 120 del Buscador
export function useBusqueda(texto) {
  const [resultado, setResultado] = useState({ texto: '', juegos: [], fallo: false }) //Lo ultimo que ha contestado RAWG
  const buscado = texto.trim()
  const hayQueBuscar = buscado.length >= 2 //Con una sola letra no vale la pena preguntar

  useEffect(() => {
    if (!hayQueBuscar) return

    let cancelado = false //Si el usuario sigue escribiendo, esta busqueda ya no nos sirve

    async function buscar() {
      try {
        const juegos = await pedirBusqueda(buscado)
        if (!cancelado) setResultado({ texto: buscado, juegos, fallo: false })
      } catch {
        if (!cancelado) setResultado({ texto: buscado, juegos: [], fallo: true })
      }
    }

    const espera = setTimeout(buscar, 400) //Esperamos 0,4 s: asi pedimos una vez por palabra y no una por letra

    return () => { //Limpieza: se ejecuta cada vez que cambia el texto
      cancelado = true
      clearTimeout(espera)
    }
  }, [buscado, hayQueBuscar])

  //Estamos buscando si lo ultimo que contesto RAWG no es de lo que hay escrito ahora
  return { juegos: resultado.juegos, fallo: resultado.fallo, buscando: hayQueBuscar && resultado.texto !== buscado }
}
