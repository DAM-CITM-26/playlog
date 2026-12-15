import { useState } from 'react'
import { useJuegos } from '../hooks/useJuegos' //Nuestro hook: nos da los juegos, si carga, si hay error y reintentar
import { buscarJuegos } from '../utils/juegos' //La funcion pura que filtra los juegos por el texto del buscador
import Cargando from '../components/Cargando'
import ErrorCarga from '../components/ErrorCarga'
import ListaJuegos from '../components/ListaJuegos'
import SinConexion from '../components/SinConexion'
import estilos from './Catalogo.module.css'

//La pantalla Catalogo (/catalogo): todos los juegos de freetogame con un buscador arriba
//Esta pantalla solo pinta: pedir los datos lo hace useJuegos y buscar lo hace buscarJuegos
export default function Catalogo() {
  const { juegos, cargando, error, sinConexion, reintentar } = useJuegos() //Cogemos lo que nos devuelve el hook
  const [texto, setTexto] = useState('') //Lo que va escribiendo el usuario en el buscador. Empieza vacio

  //Segun en que punto este la carga, enseñamos una cosa u otra:
  if (sinConexion) return <SinConexion /> //0. No hay internet: solo el aviso, ninguna tarjeta
  if (cargando) return <Cargando texto="Cargando juegos…" /> //1. Todavia esperando a la api
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} /> //2. La api ha fallado

  //3. Ya tenemos los juegos: nos quedamos con los que coinciden con lo escrito
  //Si el buscador esta vacio, buscarJuegos devuelve todos
  const encontrados = buscarJuegos(juegos, texto)

  //El buscador es un input controlado: value es el texto guardado y onChange lo actualiza a cada letra
  //Cada vez que cambia el texto la pantalla se vuelve a pintar con los juegos que coinciden
  //El label esta oculto con la clase "oculto", pero el lector de pantalla si lo lee
  //Si no coincide ninguno, ListaJuegos enseña "Sin resultados."
  return (
    <section className={estilos.pantalla}>
      <h2>Catálogo</h2>
      <label className={estilos.oculto} htmlFor="buscar">Buscar juego</label>
      <input
        id="buscar"
        className={estilos.buscador}
        type="search"
        placeholder="🔍  Busca en el catálogo"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
      />
      <p className={estilos.contador}>{encontrados.length} juegos</p>
      <ListaJuegos juegos={encontrados} mostrarPuesto={false} vacio="Sin resultados." />
    </section>
  )
}
