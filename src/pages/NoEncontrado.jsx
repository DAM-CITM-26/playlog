import { useNavigate } from 'react-router-dom'
import estilos from './NoEncontrado.module.css'

export default function NoEncontrado({ mensaje = 'La página que buscas no existe.' }) {
  const navigate = useNavigate()

  return (
    <section className={estilos.pantalla} role="status">
      <span className={estilos.codigo} aria-hidden="true">404</span>
      <h2>No encontrado</h2>
      <p className={estilos.mensaje}>{mensaje}</p>
      <button className={estilos.volver} type="button" onClick={() => navigate('/')}>
        Volver a Tendencia
      </button>
    </section>
  )
}
