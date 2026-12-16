import { NavLink } from 'react-router-dom'
import Icono from './Icono'
import estilos from './BarraPestanas.module.css'

const PESTANAS = [
  { ruta: '/', texto: 'Home', icono: 'inicio' },
  { ruta: '/catalogo', texto: 'Buscador', icono: 'buscar' },
  { ruta: '/biblioteca', texto: 'Biblioteca', icono: 'guardado' },
]

export default function BarraPestanas() {
  return (
    <nav className={estilos.barra} aria-label="Secciones de Playlog">
      {PESTANAS.map(({ ruta, texto, icono }) => (
        <NavLink
          key={ruta}
          to={ruta}
          end={ruta === '/'}
          className={({ isActive }) =>
            `${estilos.pestana}${isActive ? ` ${estilos.activa}` : ''}`
          }
        >
          <Icono nombre={icono} />
          <span className={estilos.texto}>{texto}</span>
        </NavLink>
      ))}
    </nav>
  )
}
