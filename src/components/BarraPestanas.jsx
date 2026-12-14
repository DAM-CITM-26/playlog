import { NavLink } from 'react-router-dom'
import estilos from './BarraPestanas.module.css'

const PESTANAS = [
  { ruta: '/', texto: 'Tendencia', icono: '\uD83D\uDD25' },
  { ruta: '/catalogo', texto: 'Cat\u00e1logo', icono: '\uD83C\uDFAE' },
  { ruta: '/biblioteca', texto: 'Biblioteca', icono: '\uD83D\uDCDA' },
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
          <span className={estilos.icono} aria-hidden="true">{icono}</span>
          <span className={estilos.texto}>{texto}</span>
        </NavLink>
      ))}
    </nav>
  )
}
