import estilos from './Valoracion.module.css'

//Pinta la valoracion media del juego, por ejemplo "★ 4.8 / 5"
//FreeToGame no trae valoracion: adaptarJuego deja ese campo en null
//Si no hay valoracion no pintamos nada, porque si no toFixed daria error y la pantalla se quedaria en blanco
export default function Valoracion({ valor }) {
  if (valor === null || valor === undefined) return null //return null = este componente no pinta nada

  return (
    <div
      className={estilos.valoracion}
      aria-label={`Valoración: ${valor.toFixed(1)} de 5`}
    >
      <span className={estilos.estrella} aria-hidden="true">
        ★
      </span>
      <span>{valor.toFixed(1)}</span>
      <span className={estilos.maxima}>/ 5</span>
    </div>
  )
}
