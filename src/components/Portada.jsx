import estilos from './Portada.module.css'
const ICONOS = {
  'Acción': '⚔️',
  'Aventura': '🗺️',
  'RPG': '🐉',
  'Deportes': '⚽',
  'Estrategia': '♟️',
}

const COLORES = {
  'Acción': '#9B354C',
  'Aventura': '#226C82',
  'RPG': '#6344A1',
  'Deportes': '#287D61',
  'Estrategia': '#7D6031',
}

//Si el juego tiene imagen la enseñamos; si no, sale el emoji de su genero
export default function Portada({ juego, className = '' }) {
  const genero = juego.genero.split(' / ')[0] //"Acción / RPG" -> "Acción"

  return (
    <div
      className={`${estilos.portada} ${className}`}
      style={{
        backgroundColor: COLORES[genero] || '#1A1B33',
      }}
      role="img"
      aria-label={`Portada de ${juego.titulo}`}
    >
      {juego.imagen ? (
        <img className={estilos.imagen} src={juego.imagen} alt="" loading="lazy" />
      ) : (
        <span aria-hidden="true">{ICONOS[genero] || '🎮'}</span>
      )}
    </div>
  )
}
