//El aviso que sale mientras esperamos a la api: un reloj de arena y un texto
//texto es lo que pone. Si no le pasamos nada pone "Cargando…"
//role="status" hace que el lector de pantalla (para personas ciegas) lo lea en voz alta
export default function Cargando({ texto = 'Cargando…' }) {
  return (
    <div className="vacio" role="status">
      <p className="icono" aria-hidden="true">⏳</p>
      <p>{texto}</p>
    </div>
  )
}