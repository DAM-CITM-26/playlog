import { NavLink } from 'react-router-dom'

const PESTANAS = [
  { ruta: '/', texto: 'Tendencia', icono: '\uD83D\uDD25' },
  { ruta: '/catalogo', texto: 'Cat\u00e1logo', icono: '\uD83C\uDFAE' },
  { ruta: '/biblioteca', texto: 'Biblioteca', icono: '\uD83D\uDCDA' },
]

export default function BarraPestanas() {
  return (
    <nav className="barra-pestanas" aria-label="Secciones de Playlog">
      {PESTANAS.map(({ ruta, texto, icono }) => (
        <NavLink
          key={ruta}
          to={ruta}
          end={ruta === '/'}
          className={({ isActive }) =>
            `pestana${isActive ? ' pestana-activa' : ''}`
          }
        >
          <span aria-hidden="true">{icono}</span>
          <span>{texto}</span>
        </NavLink>
      ))}
    </nav>
  )
}
