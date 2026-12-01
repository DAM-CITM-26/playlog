import { Link } from 'react-router-dom'
import Portada from './Portada'
import Valoracion from './Valoracion'
import Plataformas from './Plataformas'

//La tarjeta de un juego: portada, titulo, genero, valoracion y plataformas
//Si conEnlace es true, toda la tarjeta es un enlace a su ficha (/juego/:id)
export default function TarjetaJuego({ juego, puesto, conEnlace = true }) {
  //Primero montamos la tarjeta y la guardamos en una variable
  //El puesto (#1) solo sale si nos lo pasan (puesto != null)
  const tarjeta = (
    <article className="card tarjeta-juego">
      <div className="tarjeta-portada">
        <Portada juego={juego} />
        {puesto != null && (
          <span className="puesto" aria-label={`Puesto ${puesto}`}>
            #{puesto}
          </span>
        )}
      </div>
      <div className="card-cuerpo">
        <h3>{juego.titulo}</h3>
        <p className="card-meta">{juego.genero}</p>
        <Valoracion valor={juego.valoracionMedia} />
        <Plataformas plataformas={juego.plataformas} />
      </div>
    </article>
  )

  if (!conEnlace) return tarjeta //Sin enlace devolvemos la tarjeta tal cual

  //Con enlace la metemos dentro de un Link de React Router, que cambia de pantalla sin recargar la pagina
  //aria-label es lo que lee el lector de pantalla, por ejemplo "Ver ficha de Lost Ark"
  return (
    <Link
      to={`/juego/${juego.id}`}
      className="tarjeta-enlace"
      aria-label={`Ver ficha de ${juego.titulo}`}
    >
      {tarjeta}
    </Link>
  )
}