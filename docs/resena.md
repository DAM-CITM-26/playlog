# Panel de reseña · Sprint 3

La ficha mantiene la ruta `/juego/:id`. El panel se abre dentro de la ficha; no añade una ruta nueva.

## Archivos

- `PanelResena.jsx`: botón de apertura, diálogo, estrellas y texto.
- `PanelResena.module.css`: aspecto del panel y estados de foco.
- `useResena.js`: borrador y sincronización con el diálogo nativo.
- `DetalleJuego.jsx`: obtiene la entrada del Context y conecta el guardado.

## Flujo

Al abrir, el borrador recibe la `valoracion` y la `resena` guardadas. Las estrellas son una puntuación personal de 1 a 5; `0` representa que aún no se ha puntuado. Escribir no cambia la Biblioteca. Guardar pasa `{ valoracion, resena }` a `actualizar` del Context existente. Cancelar o Escape descartan el borrador.

La función `actualizarEntrada` de Marc conserva el estado anterior del juego y evita duplicarlo. Si todavía no hay una entrada, esa función aplica su estado inicial `Quiero jugar`. El Provider guarda después la Biblioteca en `localStorage`.

La puntuación personal no cambia `valoracionMedia` de la API: son datos distintos.

## Accesibilidad

El elemento `dialog` abre con `showModal()`, mantiene la interacción dentro del panel y permite cancelar con Escape. El foco empieza en su título y vuelve al botón al cerrar. Las estrellas usan radios nativos con nombres de 1 a 5, y el texto tiene una etiqueta visible. Los controles nuevos tienen un área táctil de al menos 44 px.

## Comprobación manual antes de la PR

- [ ] Abrir la ficha de un juego real del catálogo.
- [ ] Guardar estrellas y texto, cerrar el panel y volver a abrirlo.
- [ ] Comprobar que el estado de Biblioteca sigue siendo el elegido.
- [ ] Editar y cancelar; repetir con Escape. No deben persistirse los cambios.
- [ ] Recargar y volver a abrir la reseña; debe conservarse lo guardado.
- [ ] Cambiar a otro juego; no debe aparecer el borrador del anterior.
- [ ] Probar Tab, flechas de los radios y foco al cerrar.
- [ ] Confirmar que el formulario cabe en móvil y se puede desplazar si aparece el teclado.

Resultado real, fecha y enlace a la PR: pendientes de completar por el equipo.
