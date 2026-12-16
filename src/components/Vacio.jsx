import estilos from './Aviso.module.css'

export default function Vacio({
  icono = '🎮',
  texto = 'No hay juegos con estos filtros.',
}) {
  return (
    <div className={estilos.aviso} role="status">
      <div className={estilos.icono} aria-hidden="true">
        {icono}
      </div>

      <p>{texto}</p>
    </div>
  )
}
