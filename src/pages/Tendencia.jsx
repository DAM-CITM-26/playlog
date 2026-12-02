
import { useState } from 'react'

import Chips from '../components/Chips'
import ListaJuegos from '../components/ListaJuegos'
import Cargando from '../components/Cargando'
import ErrorCarga from '../components/ErrorCarga'
import SinConexion from '../components/SinConexion'

//Los juegos salen de la api con el mismo hook que el Catalogo (antes salian fijos de src/data/juegos.js)
import { useJuegos } from '../hooks/useJuegos'

import {
  filtrarJuegos,
  ordenarPorTendencia,
} from '../utils/juegos'

//Las opciones son los valores que trae de verdad freetogame: todos sus juegos son de PC o de navegador
//Con las de los datos de ejemplo (PlayStation, Xbox, Acción…) los filtros no encontrarian ningun juego
const OPCIONES_PLATAFORMA = [
  'Todas',
  'PC (Windows)',
  'Web Browser',
]

const OPCIONES_GENERO = [
  'Todos',
  'MMORPG',
  'Shooter',
  'Strategy',
  'Card Game',
  'MOBA',
  'Sports',
]

export default function Tendencia() {
  const { juegos, cargando, error, sinConexion, reintentar } = useJuegos()
  const [plataforma, setPlataforma] = useState('Todas')
  const [genero, setGenero] = useState('Todos')

  //Igual que en el Catalogo: sin internet, cargando o con error no se pinta ninguna tarjeta
  if (sinConexion) return <SinConexion />
  if (cargando) return <Cargando texto="Cargando juegos…" />
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} />

  // Filtramos según la plataforma y el género.
  const juegosFiltrados = filtrarJuegos(juegos, {
    plataforma,
    genero,
  })

  // Ordenamos los resultados por tendencia descendente.
  const juegosOrdenados = ordenarPorTendencia(juegosFiltrados)

  return (
    <section className="pantalla-tendencia">
      <div className="titulo-pagina">
        <h2>🔥 Tendencia</h2>
        <p>
          Descubre los videojuegos más populares.
        </p>
      </div>

      <section className="seccion filtros">
        <h3 id="titulo-plataformas">Plataforma</h3>

        <div aria-labelledby="titulo-plataformas">
          <Chips
            opciones={OPCIONES_PLATAFORMA}
            valor={plataforma}
            onCambio={setPlataforma}
          />
        </div>
      </section>

      <section className="seccion filtros">
        <h3 id="titulo-generos">Género</h3>

        <div aria-labelledby="titulo-generos">
          <Chips
            opciones={OPCIONES_GENERO}
            valor={genero}
            onCambio={setGenero}
          />
        </div>
      </section>

      <section
        className="seccion resultados"
        aria-labelledby="titulo-resultados"
      >
        <div className="resultados-cabecera">
          <h3 id="titulo-resultados">
            Juegos en tendencia
          </h3>

          <span className="contador">
            {juegosOrdenados.length} juegos
          </span>
        </div>

        <ListaJuegos juegos={juegosOrdenados} conEnlace={false} />
      </section>
    </section>
  )
}
