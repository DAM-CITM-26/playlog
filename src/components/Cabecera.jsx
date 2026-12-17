import { useLocation } from 'react-router-dom'
import estilos from './Cabecera.module.css'

//El titulo de cada pestaña, segun la direccion
const TITULOS = {
  '/': 'Home',
  '/catalogo': 'Buscador',
  '/biblioteca': 'Tu Biblioteca',
}

export default function Cabecera() {
  const { pathname } = useLocation() //La direccion en la que estamos, ej: "/catalogo"
  const titulo = TITULOS[pathname]

  if (!titulo) return null //La ficha y el 404 ya llevan su propio titulo

  return (
    <header className={estilos.cabecera}>
      <h1 className={estilos.titulo}>{titulo}</h1>
    </header>
  )
}
