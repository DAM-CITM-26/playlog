import estilos from './Valoracion.module.css'

//Pinta la valoracion media del juego, por ejemplo "★★★★☆ 4.2 / 5"
//Si nadie lo ha votado, adaptarJuego deja ese campo en null
//Si no hay valoracion no pintamos nada, porque si no toFixed daria error y la pantalla se quedaria en blanco
export default function Valoracion({ valor }) {
  if (valor === null || valor === undefined) return null //return null = este componente no pinta nada

  const llenas = Math.round(valor) //4.2 -> 4 estrellas llenas

  return (
    <div
      className={estilos.valoracion}
      aria-label={`Valoración: ${valor.toFixed(1)} de 5`}
    >
      <span className={estilos.estrella} aria-hidden="true">
        {'★'.repeat(llenas)}{'☆'.repeat(5 - llenas)}
      </span>
      <span>{valor.toFixed(1)}</span>
      <span className={estilos.maxima}>/ 5</span>
    </div>
  )
}
