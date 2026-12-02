import { useParams, useNavigate } from 'react-router-dom'
import { useJuego } from '../hooks/useJuego' //Nuestro hook que pide un juego por su id
import Cargando from '../components/Cargando'
import ErrorCarga from '../components/ErrorCarga'
import Portada from '../components/Portada'
import Valoracion from '../components/Valoracion'
import Plataformas from '../components/Plataformas'
import SinConexion from '../components/SinConexion'
import NoEncontrado from './NoEncontrado'

//La ficha de un juego. Se abre al pulsar una tarjeta del Catalogo, en /juego/:id
//Por ejemplo /juego/517 es la ficha de Lost Ark
export default function DetalleJuego() {
  const { id } = useParams() //useParams lee la direccion: en /juego/517 nos da id = "517"
  const navigate = useNavigate() //useNavigate sirve para cambiar de pantalla desde el codigo (boton volver)
  const { juego, cargando, error, noExiste, sinConexion, reintentar } = useJuego(id) //Pedimos ese juego a la api con nuestro hook

  //Igual que en el Catalogo, enseñamos una cosa u otra segun como vaya:
  if (sinConexion) return <SinConexion /> //0. No hay internet: solo el aviso, ninguna ficha
  if (cargando) return <Cargando texto="Cargando el juego…" /> //1. Esperando a la api
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} /> //2. La api ha fallado
  if (noExiste) return <NoEncontrado mensaje="Ese juego no existe." /> //3. El id no existe (por ejemplo /juego/99999): pantalla 404

  //4. Todo bien: pintamos la ficha con los datos del juego
  //El boton de volver usa navigate para llevarnos otra vez al Catalogo
  return (
    <section className="pantalla-detalle">
      <button className="boton-volver" type="button" onClick={() => navigate('/catalogo')}>
        <span aria-hidden="true">←</span> Volver al catálogo
      </button>
      <Portada juego={juego} />
      <h2>{juego.titulo}</h2>
      <p>{juego.descripcion}</p>
      <Valoracion valor={juego.valoracionMedia} />
      <Plataformas plataformas={juego.plataformas} />
    </section>
  )
}