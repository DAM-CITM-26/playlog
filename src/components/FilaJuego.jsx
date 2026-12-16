import { Link } from 'react-router-dom'
import Portada from './Portada'
import estilos from './FilaJuego.module.css'

//Una fila de lista: portada pequeña, titulo y "PC · RPG". La usan el Buscador y Tu Biblioteca
//children es lo que cada pantalla quiera añadir debajo (la Biblioteca pone el estado)
export default function FilaJuego({ juego, children }) {
  const detalle = [juego.plataformas[0], juego.genero].filter(Boolean).join(' · ') //filter(Boolean) quita la plataforma si no hay

  return (
    <li>
      <Link className={estilos.fila} to={`/juego/${juego.id}`}>
        <Portada juego={juego} className={estilos.portada} />
        <div className={estilos.texto}>
          <h2 className={estilos.titulo}>{juego.titulo}</h2>
          <p className={estilos.detalle}>{detalle}</p>
          {children}
        </div>
      </Link>
    </li>
  )
}
