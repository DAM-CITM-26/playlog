import { useEffect, useRef, useState } from 'react'

// El formulario tiene un borrador: la biblioteca solo cambia al guardar.
export function useResena(entrada, onGuardar) {
  const [abierta, setAbierta] = useState(false)
  const [valoracion, setValoracion] = useState(0)
  const [resena, setResena] = useState('')
  const dialogoRef = useRef(null)
  const tituloRef = useRef(null)
  const botonRef = useRef(null)

  useEffect(() => {
    if (!abierta) return

    const dialogo = dialogoRef.current
    const boton = botonRef.current
    dialogo.showModal()
    tituloRef.current.focus()

    // El diálogo nativo mantiene el foco dentro mientras está abierto.
    return () => {
      dialogo.close()
      boton?.focus()
    }
  }, [abierta])

  function abrir() {
    // Se recuperan los valores guardados cada vez que se abre el panel.
    setValoracion(entrada?.valoracion ?? 0)
    setResena(entrada?.resena ?? '')
    setAbierta(true)
  }

  function cerrar() {
    setAbierta(false)
  }

  function cancelar(evento) {
    evento.preventDefault()
    cerrar()
  }

  function guardar(evento) {
    evento.preventDefault()
    onGuardar({ valoracion, resena })
    cerrar()
  }

  return {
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
  }
}
