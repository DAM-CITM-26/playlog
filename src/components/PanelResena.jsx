import { useId } from 'react'
import { useResena } from '../hooks/useResena'
import estilos from './PanelResena.module.css'

export default function PanelResena({ titulo, entrada, onGuardar }) {
  const identificador = useId()
  const {
    dialogoRef,
    tituloRef,
    botonRef,
    valoracion,
    resena,
    setValoracion,
    setResena,
    abrir,
    cerrar,
    cancelar,
    guardar,
  } = useResena(entrada, onGuardar)

  // La ficha muestra lo guardado en la biblioteca, no el borrador del formulario.
  const puntuacionGuardada = entrada?.valoracion ?? 0
  const textoGuardado = entrada?.resena?.trim() ?? ''
  const tieneResena = puntuacionGuardada > 0 || textoGuardado !== ''

  return (
    <div className={estilos.contenedor}>
      {tieneResena && (
        <p className={estilos.resenaGuardada}>
          {puntuacionGuardada > 0 && (
            <span
              className={estilos.estrellasGuardadas}
              role="img"
              aria-label={`Tu valoración es de ${puntuacionGuardada} sobre 5`}
            >
              {'★'.repeat(puntuacionGuardada)}
            </span>
          )}
          {textoGuardado}
        </p>
      )}

      <button
        ref={botonRef}
        className={estilos.abrir}
        type="button"
        onClick={abrir}
        aria-haspopup="dialog"
      >
        <span aria-hidden="true">✍️</span>{' '}
        {tieneResena ? 'Editar reseña' : 'Escribir reseña'}
      </button>

      <dialog
        ref={dialogoRef}
        className={estilos.panel}
        aria-labelledby={`${identificador}-titulo`}
        onCancel={cancelar}
      >
        <form className={estilos.formulario} onSubmit={guardar}>
          <h2 id={`${identificador}-titulo`} ref={tituloRef} tabIndex={-1}>
            Tu reseña de {titulo}
          </h2>

          <fieldset className={estilos.puntuacion}>
            <legend>Tu valoración</legend>
            <div className={estilos.estrellas}>
              {[1, 2, 3, 4, 5].map((puntuacion) => (
                <label key={puntuacion} className={estilos.opcion}>
                  <input
                    className={estilos.radio}
                    type="radio"
                    name={`${identificador}-valoracion`}
                    value={puntuacion}
                    checked={valoracion === puntuacion}
                    onChange={() => setValoracion(puntuacion)}
                    aria-label={`${puntuacion} de 5 estrellas`}
                  />
                  <span className={estilos.estrella} aria-hidden="true">
                    {puntuacion <= valoracion ? '★' : '☆'}
                  </span>
                </label>
              ))}
            </div>
            <p className={estilos.puntuacionActual}>
              {valoracion === 0 ? 'Sin puntuación' : `${valoracion} de 5`}
            </p>
          </fieldset>

          <div className={estilos.campo}>
            <label htmlFor={`${identificador}-texto`}>Reseña</label>
            <textarea
              id={`${identificador}-texto`}
              className={estilos.texto}
              rows={4}
              placeholder="¿Qué te ha parecido?"
              value={resena}
              onChange={(evento) => setResena(evento.target.value)}
            />
          </div>

          <div className={estilos.acciones}>
            <button className={estilos.guardar} type="submit">Guardar</button>
            <button className={estilos.cancelar} type="button" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </form>
      </dialog>
    </div>
  )
}
