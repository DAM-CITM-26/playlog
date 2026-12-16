import estilos from './Aviso.module.css'

//El aviso que sale cuando la api falla, con un boton para volver a intentarlo
//mensaje es el texto del error (viene del hook)
//onReintentar es la funcion reintentar del hook: al pulsar el boton la llamamos y se vuelven a pedir los datos
//role="alert" hace que el lector de pantalla avise del error
export default function ErrorCarga({ mensaje, onReintentar }) {
  return (
    <div className={estilos.aviso} role="alert">
      <p className={estilos.icono} aria-hidden="true">⚠️</p>
      <p>{mensaje}</p>
      <button type="button" className={estilos.boton} onClick={onReintentar}>
        Reintentar
      </button>
    </div>
  )
}