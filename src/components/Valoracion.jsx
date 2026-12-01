//Pinta la valoracion media del juego, por ejemplo "★ 4.8 / 5"
//Los juegos de Tendencia la tienen, pero los de freetogame no (les pusimos null en adaptarJuego)
//Si no hay valoracion no pintamos nada, porque si no toFixed daria error y la pantalla se quedaria en blanco
export default function Valoracion({ valor }) {
  if (valor === null || valor === undefined) return null //return null = este componente no pinta nada

  return (
    <div
      className="valoracion"
      aria-label={`Valoración: ${valor.toFixed(1)} de 5`}
    >
      <span className="estrellas" aria-hidden="true">
        ★
      </span>
      <span>{valor.toFixed(1)}</span>
      <span className="valoracion-maxima">/ 5</span>
    </div>
  )
}