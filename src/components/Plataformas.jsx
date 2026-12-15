import estilos from './Plataformas.module.css'
export default function Plataformas({ plataformas }) {
  return (
    <div className={estilos.plataformas} aria-label="Plataformas disponibles">
      {plataformas.map((plataforma) => (
        <span key={plataforma} className={estilos.etiqueta}>
          {plataforma}
        </span>
      ))}
    </div>
  )
}
