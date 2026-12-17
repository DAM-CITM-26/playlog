import { useContext, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useJuego } from '../hooks/useJuego' //Nuestro hook que pide un juego por su id
import Cargando from '../components/Cargando'
import ErrorCarga from '../components/ErrorCarga'
import Portada from '../components/Portada'
import Valoracion from '../components/Valoracion'
import Plataformas from '../components/Plataformas'
import SinConexion from '../components/SinConexion'
import NoEncontrado from './NoEncontrado'
import Chips from '../components/Chips'
import PanelResena from '../components/PanelResena'
import { BibliotecaContext } from '../context/biblioteca-context'
import { ESTADOS } from '../utils/biblioteca'
import estilos from './DetalleJuego.module.css'

//La ficha de un juego, en /juego/:id. Ademas de sus datos, deja marcarlo en la biblioteca
export default function DetalleJuego() {
  const { id } = useParams() //useParams lee la direccion: en /juego/517 nos da id = "517"
  const navigate = useNavigate() //Para el boton de volver
  const { juego, cargando, error, noExiste, sinConexion, reintentar } = useJuego(id) //Pedimos ese juego a la api
  const { buscar, actualizar } = useContext(BibliotecaContext) //La biblioteca, del Context (antes de los return)
  const [completa, setCompleta] = useState(false) //Si se ve toda la descripcion o solo el principio

  if (sinConexion) return <SinConexion />
  if (cargando) return <Cargando texto="Cargando el juego…" />
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} />
  if (noExiste) return <NoEncontrado mensaje="Ese juego no existe." />

  return (
    <section className={estilos.pantalla}>
      <button className={estilos.volver} type="button" onClick={() => navigate('/catalogo')}>
        <span aria-hidden="true">←</span> Volver al buscador
      </button>
      <Portada juego={juego} className={estilos.portada} />
      <h1 className={estilos.titulo}>{juego.titulo}</h1>
      <p className={estilos.genero}>{juego.genero}</p>
      <Plataformas plataformas={juego.plataformas} />
      <p className={completa ? estilos.descripcion : `${estilos.descripcion} ${estilos.recortada}`}>
        {juego.descripcion}
      </p>
      {juego.descripcion.length > 250 && (
        <button
          className={estilos.leerMas}
          type="button"
          aria-expanded={completa}
          onClick={() => setCompleta(!completa)}
        >
          {completa ? 'Leer menos' : 'Leer más'}
        </button>
      )}
      <Valoracion valor={juego.valoracionMedia} />

      <section className={estilos.biblioteca}>
        <h2>En mi biblioteca</h2>
        <Chips
          opciones={ESTADOS}
          valor={buscar(juego.id)?.estado ?? ''} //Que boton sale en azul ('' = ninguno)
          onCambio={(estado) => actualizar(juego, { estado })} //Al pulsar, guardamos el juego con ese estado
        />
        <PanelResena
          key={juego.id}
          titulo={juego.titulo}
          entrada={buscar(juego.id)}
          onGuardar={(cambios) => actualizar(juego, cambios)}
        />
      </section>
    </section>
  )
}
