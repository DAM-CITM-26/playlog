import { useState } from 'react'
import Chips from '../components/Chips'
import ListaJuegos from '../components/ListaJuegos'
import Cargando from '../components/Cargando'
import ErrorCarga from '../components/ErrorCarga'
import SinConexion from '../components/SinConexion'
import estilos from './Tendencia.module.css'
import { useJuegos } from '../hooks/useJuegos' //El mismo hook que el Catalogo, pero pidiendo los mas populares
import {
  filtrarJuegos,
  masPopulares,
  plataformasDisponibles,
  generosPrincipales,
} from '../utils/juegos'

//La pantalla Tendencia (/): los 10 juegos mas populares de freetogame, con chips de plataforma y de genero
//Antes usaba los juegos de ejemplo de src/data/juegos.js, ahora todo viene de la api
export default function Tendencia() {
  const { juegos, cargando, error, sinConexion, reintentar } = useJuegos('popularity') //Pedimos los juegos de mas a menos popular
  const [plataforma, setPlataforma] = useState('Todas') //El chip de plataforma elegido
  const [genero, setGenero] = useState('Todos') //El chip de genero elegido

  if (sinConexion) return <SinConexion /> //Sin internet: solo el aviso, ninguna tarjeta
  if (cargando) return <Cargando texto="Cargando juegos en tendencia…" /> //Esperando a la api
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} /> //La api ha fallado

  //Los chips salen de los juegos que han llegado (asi solo hay opciones que existen)
  const opcionesPlataforma = ['Todas', ...plataformasDisponibles(juegos)]
  const opcionesGenero = ['Todos', ...generosPrincipales(juegos, 5)]

  //Filtramos con los dos chips y nos quedamos con los 10 mas populares
  const juegosTendencia = masPopulares(filtrarJuegos(juegos, { plataforma, genero }), 10)

  return (
    <section className={estilos.pantalla}>
      <div className={estilos.cabecera}>
        <h2>🔥 Tendencia</h2>
        <p>Los juegos gratis más populares ahora mismo.</p>
      </div>

      <section className={estilos.filtros}>
        <h3 id="titulo-plataformas">Plataforma</h3>
        <div aria-labelledby="titulo-plataformas">
          <Chips opciones={opcionesPlataforma} valor={plataforma} onCambio={setPlataforma} />
        </div>
      </section>

      <section className={estilos.filtros}>
        <h3 id="titulo-generos">Género</h3>
        <div aria-labelledby="titulo-generos">
          <Chips opciones={opcionesGenero} valor={genero} onCambio={setGenero} />
        </div>
      </section>

      <section className={estilos.resultados} aria-labelledby="titulo-resultados">
        <div className={estilos.resultadosCabecera}>
          <h3 id="titulo-resultados">Juegos en tendencia</h3>
          <span className={estilos.contador}>{juegosTendencia.length} juegos</span>
        </div>
        <ListaJuegos juegos={juegosTendencia} />
      </section>
    </section>
  )
}
