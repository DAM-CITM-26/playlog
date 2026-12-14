import { Link } from 'react-router-dom'
import estilos from './Cabecera.module.css'

export default function Cabecera() {
  return (
    <header className={estilos.cabecera}>
      <h1 className={estilos.titulo}><Link className={estilos.logo} to="/">Playlog</Link></h1>
      <span className={estilos.sprint}>Sprint 3</span>
    </header>
  )
}
