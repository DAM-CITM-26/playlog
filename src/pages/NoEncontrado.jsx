import { useNavigate } from 'react-router-dom'

export default function NoEncontrado({ mensaje = 'La página que buscas no existe.' }) {
  const navigate = useNavigate()

  return (
    <section className="pantalla-no-encontrado" role="status">
      <span className="error-codigo" aria-hidden="true">404</span>
      <h2>No encontrado</h2>
      <p>{mensaje}</p>
      <button className="boton-volver" type="button" onClick={() => navigate('/')}>
        Volver a Tendencia
      </button>
    </section>
  )
}
