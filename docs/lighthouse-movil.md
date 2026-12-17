# Lighthouse, accesibilidad y móvil · Sprint 3

Jie y Marc · [PR #28 · Preparación del registro](https://github.com/DAM-CITM-26/playlog/pull/28)

El despliegue del 16/12/2026 se completó en [GitHub Actions](https://github.com/DAM-CITM-26/playlog/actions/runs/49829922763). Las tablas siguientes quedan reservadas para las mediciones de Lighthouse y las pruebas manuales del equipo.

## Condiciones de la comprobación

- Aplicación publicada en [GitHub Pages](https://dam-citm-26.github.io/playlog/#/).
- Versión de referencia desplegada el 16/12/2026 — [`fe14cc6`](https://github.com/DAM-CITM-26/playlog/commit/fe14cc68a25dbd8ce022212738bf0020e2b939c3). Anotar el commit probado si se utiliza otra versión.
- Fecha: pendiente.
- Persona que realiza cada prueba: pendiente.
- Móvil, sistema operativo y navegador: pendiente.
- Versión de Lighthouse y configuración: pendiente.

Lighthouse se ejecuta en la app publicada, con perfil móvil, no en `npm run dev`. Para comparar antes/después, mantener el mismo dispositivo o emulación, opciones y condiciones. Anotar si Lighthouse limpió el almacenamiento, porque puede borrar la biblioteca usada en la prueba; usar datos de prueba y recrearlos cuando haga falta.

## 1. Recorrido de la app publicada

Recorrer Tendencia → Catálogo → ficha de un juego → marcar estado → abrir reseña → puntuar y escribir → Guardar → comprobar estrellas y texto debajo de los estados → Biblioteca → volver a la ficha → editar → Cancelar. Probar también una URL desconocida y un ID que no exista.

Usar un ID obtenido del catálogo real; no dar por hecho que el juego `1` existe en FreeToGame.

| Pantalla o estado | Captura móvil | Resultado y observaciones |
| --- | --- | --- |
| Tendencia con chips y dos tarjetas por fila | Pendiente | Pendiente |
| Catálogo y búsqueda | Pendiente | Pendiente |
| Catálogo sin resultados | Pendiente | Pendiente |
| Ficha y estado en Biblioteca | Pendiente | Pendiente |
| Panel de reseña abierto | Pendiente | Pendiente |
| Reseña guardada visible en la ficha | Pendiente | Pendiente |
| Biblioteca filtrada y puntuación guardada | Pendiente | Pendiente |
| Ruta no encontrada | Pendiente | Pendiente |
| Juego inexistente | Pendiente | Pendiente |
| Estado sin conexión | Pendiente | Pendiente |

## 2. Lighthouse: antes y después

Guardar las capturas o informes y enlazarlos en el capítulo. Repetir después de corregir. En el panel de reseña se puede usar el modo de instantánea para la accesibilidad de ese estado; conservar además la auditoría de navegación de la ficha para rendimiento.

| Pantalla | Accesibilidad antes | Después | Rendimiento antes | Después | Corrección o explicación | Evidencia |
| --- | --- | --- | --- | --- | --- | --- |
| Tendencia | — | — | — | — | Pendiente | Pendiente |
| Catálogo | — | — | — | — | Pendiente | Pendiente |
| Ficha | — | — | — | — | Pendiente | Pendiente |
| Biblioteca | — | — | — | — | Pendiente | Pendiente |
| No encontrado | — | — | — | — | Pendiente | Pendiente |

Panel de reseña abierto: resultado de accesibilidad y evidencia pendientes.

## 3. Batería de accesibilidad

| Qué se prueba | Cómo | Antes | Cambio | Después |
| --- | --- | --- | --- | --- |
| Contraste | Revisar texto, chips, botones y estrellas con las herramientas del navegador. | Pendiente | Pendiente | Pendiente |
| Información además del color | Comprobar texto, estrellas rellenas/vacías, estado activo y nombres accesibles. | Pendiente | Pendiente | Pendiente |
| Tamaño táctil | Medir y probar los controles con el dedo; objetivo del equipo: 44 × 44 px en los controles nuevos. | Pendiente | Pendiente | Pendiente |
| Foco visible | Recorrer enlaces, filtros y botones con Tab. Comprobar que la barra fija no los tapa. | Pendiente | Pendiente | Pendiente |
| Teclado en la reseña | Abrir, recorrer controles, cambiar estrellas con flechas, guardar, cancelar y pulsar Escape. Verificar retorno del foco. | Pendiente | Pendiente | Pendiente |
| Lector de pantalla | Usar VoiceOver o TalkBack: pestañas, título del diálogo, estrellas y campo Reseña tienen nombre comprensible. | Pendiente | Pendiente | Pendiente |
| Tamaño del texto | Aumentar el texto/zoom y comprobar títulos largos, mensajes y panel sin contenido cortado. | Pendiente | Pendiente | Pendiente |
| Anchos móviles | Comprobar 320, 375 y 390 px: dos tarjetas por fila, sin desplazamiento horizontal de la página. Los chips pueden desplazarse horizontalmente. | Pendiente | Pendiente | Pendiente |

## 4. Instalación, persistencia y arranque sin conexión

1. Abrir la URL publicada con conexión y esperar a que el service worker esté instalado.
2. Instalar la app desde el navegador del móvil.
3. Abrirla desde su icono, buscar un juego, marcar un estado y guardar estrellas y una reseña de prueba.
4. Cerrar la app y volver a abrirla. Confirmar que se conservan el estado, las estrellas y el texto.
5. Cambiar una reseña y pulsar Cancelar. Reabrirla y confirmar que sigue el texto guardado previamente.
6. Cerrar la app, activar modo avión y abrirla de nuevo desde el icono. Debe cargar la interfaz, mostrar el estado «Sin conexión» en las pantallas que dependen de la API y permitir ver la Biblioteca guardada.
7. Quitar el modo avión y comprobar que las pantallas recuperan sus datos.
8. Tras un despliegue nuevo, cerrar todas las ventanas de la app y abrirla otra vez con conexión. Verificar la actualización y que la biblioteca se conserva.

| Comprobación | Resultado real | Evidencia |
| --- | --- | --- |
| Se instala y abre desde el icono | Pendiente | Pendiente |
| Recuerda estado, estrellas y texto al cerrar | Pendiente | Pendiente |
| Cancelar no guarda el borrador | Pendiente | Pendiente |
| Arranca en modo avión después de una primera visita con conexión | Pendiente | Pendiente |
| Biblioteca disponible sin conexión | Pendiente | Pendiente |
| Se recupera al volver la conexión | Pendiente | Pendiente |
| Recibe una nueva versión sin borrar la biblioteca | Pendiente | Pendiente |

`localStorage` conserva datos en ese navegador/dispositivo; no los sincroniza entre móviles o navegadores. La API sigue necesitando conexión. La caché del service worker guarda los archivos de la interfaz, no las respuestas de FreeToGame.

## 5. Matriz de usabilidad

Comparar con las tareas y los hallazgos del prototipo de Figma (Entregable 3). Para cada fila usar una de estas opciones: **sigue validada**, **validada en este sprint**, **hay que revalidarla** o **hay que validarla** si es nueva.

| Tarea | Validación | Anotaciones |
| --- | --- | --- |
| Encontrar un juego mediante filtros o búsqueda | Pendiente de comparar con Figma | Revisar los hallazgos y acciones originales. |
| Marcar un juego y encontrarlo en Biblioteca | Pendiente de comparar con Figma | Comprobar cómo se entiende el estado seleccionado. |
| Escribir, guardar y editar una reseña | Pendiente de comparar con Figma | Revisar si ya se probó en el prototipo o es una tarea nueva. |
| Instalar y volver a abrir la app | Pendiente de comparar con Figma | Anotar dónde puede confundirse una persona. |

## Cierre de la tarea

- [ ] Resultados reales y capturas incorporados al capítulo del Sprint 3.
- [ ] Incidencias corregidas o explicadas con enlaces a sus PR.
- [ ] Revisión de la otra persona del equipo.
- [ ] PR de esta tarea enlazada desde Trello.

Cerrar la tarea de comprobaciones cuando el capítulo recoja las mediciones, las capturas y las incidencias observadas.
