import { useContext } from 'react'
import ListaJuegos from '../components/ListaJuegos'
import Cargando from '../components/Cargando'
import ErrorCarga from '../components/ErrorCarga'
import SinConexion from '../components/SinConexion'
import { BibliotecaContext } from '../context/biblioteca-context'
import { useJuegos } from '../hooks/useJuegos' //El mismo hook que el Buscador, pero pidiendo los mas populares
import { recientes } from '../utils/biblioteca'
import { masPopulares } from '../utils/juegos'
import estilos from './Tendencia.module.css'

//La pantalla Home (/): mis ultimos juegos guardados y los 10 mas populares de RAWG
export default function Tendencia() {
  const { juegos, cargando, error, sinConexion, reintentar } = useJuegos('popularity') //Pedimos los juegos de mas a menos popular
  const { biblioteca } = useContext(BibliotecaContext)

  if (sinConexion) return <SinConexion /> //Sin internet: solo el aviso, ninguna tarjeta
  if (cargando) return <Cargando texto="Cargando juegos en tendencia…" /> //Esperando a la api
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} /> //La api ha fallado

  //En la biblioteca el id se llama juegoId: le ponemos id para que la tarjeta lo entienda
  const juegosRecientes = recientes(biblioteca, 4).map((entrada) => ({ ...entrada, id: entrada.juegoId }))

  //Recientes solo sale si ya hay algun juego guardado
  return (
    <div className={estilos.pantalla}>
      {juegosRecientes.length > 0 && (
        <section className={estilos.seccion} aria-labelledby="titulo-recientes">
          <h2 id="titulo-recientes">Recientes</h2>
          <ListaJuegos juegos={juegosRecientes} mostrarPuesto={false} />
        </section>
      )}

      <section className={estilos.seccion} aria-labelledby="titulo-tendencia">
        <h2 id="titulo-tendencia">Tendencia</h2>
        <ListaJuegos juegos={masPopulares(juegos, 10)} />
      </section>
    </div>
  )
}
