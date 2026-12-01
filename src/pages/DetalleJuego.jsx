import { useParams, useNavigate } from 'react-router-dom'
import { JUEGOS } from '../data/juegos'
import { encontrarJuegoPorId } from '../utils/encontrarJuegoPorId'
import Portada from '../components/Portada'
import Valoracion from '../components/Valoracion'
import Plataformas from '../components/Plataformas'
import NoEncontrado from './NoEncontrado'

// Temporal: el equipo de datos sustituira JUEGOS por useJuego(id) + API.
export default function DetalleJuego() {
  const { id } = useParams()
  const navigate = useNavigate()
  const juego = encontrarJuegoPorId(JUEGOS, id)

  if (!juego) return <NoEncontrado mensaje="Ese juego no existe." />

  return (
    <section className="pantalla-detalle">
      <button className="boton-volver" type="button" onClick={() => navigate('/')}>
        <span aria-hidden="true">{String.fromCharCode(8592)}</span> Volver a Tendencia
      </button>
      <Portada juego={juego} />
      <h2>{juego.titulo}</h2>
      <p>{juego.descripcion}</p>
      <Valoracion valor={juego.valoracionMedia} />
      <Plataformas plataformas={juego.plataformas} />
    </section>
  )
}
