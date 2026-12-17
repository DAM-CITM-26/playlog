# Panel de reseña · Sprint 3

La ficha mantiene la ruta `/juego/:id`. El panel se abre dentro de la ficha; no añade una ruta nueva.

## Archivos

- `PanelResena.jsx`: resumen guardado, botón de apertura, diálogo, estrellas y texto.
- `PanelResena.module.css`: aspecto del panel y estados de foco.
- `useResena.js`: borrador y sincronización con el diálogo nativo.
- `DetalleJuego.jsx`: obtiene la entrada del Context y conecta el guardado.

## Qué aparece en la ficha

Debajo de los chips de estado, el componente lee `entrada.valoracion` y `entrada.resena`. Si se guardan cinco estrellas y el comentario «hola», la ficha muestra **★★★★★ hola** encima del botón **Editar reseña**. Si solo se ha guardado uno de los dos campos, aparece únicamente ese contenido. Los espacios en blanco por sí solos no cuentan como comentario.

Cuando no hay puntuación ni texto, se muestra **Escribir reseña**. El resumen respeta los saltos de línea y permite que un texto largo se ajuste al ancho del móvil.

## Flujo

Al abrir, el borrador recibe la `valoracion` y la `resena` guardadas. Las estrellas son una puntuación personal de 1 a 5; `0` representa que aún no se ha puntuado. Escribir no cambia la Biblioteca. Guardar pasa `{ valoracion, resena }` a `actualizar` del Context existente. Cancelar o Escape descartan el borrador.

La función `actualizarEntrada` de Marc conserva el estado anterior del juego y evita duplicarlo. Si todavía no hay una entrada, esa función aplica su estado inicial `Quiero jugar`. El Provider guarda después la Biblioteca en `localStorage`.

La puntuación personal no cambia `valoracionMedia` de la API: son datos distintos.

## Accesibilidad

El elemento `dialog` abre con `showModal()`, mantiene la interacción dentro del panel y permite cancelar con Escape. El foco empieza en su título y vuelve al botón al cerrar. Las estrellas usan radios nativos con nombres de 1 a 5, y el texto tiene una etiqueta visible. Los controles nuevos tienen un área táctil de al menos 44 px.

## Cambios integrados

- [PR #23](https://github.com/DAM-CITM-26/playlog/pull/23) — Panel, borrador, puntuación y guardado.
- [PR #30](https://github.com/DAM-CITM-26/playlog/pull/30) — Estrellas y comentario visibles en la ficha.

## Cómo comprobarlo

- Abrir la ficha de un juego real del catálogo.
- Guardar estrellas y texto. Comprobar que se ven debajo de los chips sin abrir el panel de nuevo.
- Comprobar que el estado de Biblioteca sigue siendo el elegido.
- Editar y cancelar; repetir con Escape. No deben persistirse los cambios.
- Recargar y volver a abrir la reseña; debe conservarse lo guardado.
- Cambiar a otro juego; no debe aparecer el borrador del anterior.
- Probar Tab, flechas de los radios y foco al cerrar.
- Confirmar que el formulario cabe en móvil y se puede desplazar si aparece el teclado.

Registrar los resultados del dispositivo en [Lighthouse y móvil](lighthouse-movil.md).
