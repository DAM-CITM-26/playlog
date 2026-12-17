# Instalación y apertura sin conexión

Responsable de esta tarea: Jie. Rama: `s3-pwa`.
Se apoya en [la publicación](publicacion.md) de la rama `s3-publicar2`. Véanse la [PR #22](https://github.com/DAM-CITM-26/playlog/pull/22) y la [PR #29](https://github.com/DAM-CITM-26/playlog/pull/29).

## Qué aporta

El manifest indica el nombre, los iconos y cómo se abre Playlog desde el móvil.
`start_url: './#/'` y `scope: './'` se resuelven desde la carpeta del manifest,
`/playlog/`. El identificador es `/playlog/`: el campo `id` se resuelve desde
el origen, por lo que `id: './'` identificaría otra dirección.

Los iconos PNG de 192, 512 y 180 píxeles reutilizan el favicon del proyecto
sobre un fondo oscuro. No hacen falta paquetes nuevos para usarlos.

La apertura sin conexión la prepara el service worker. Se registra únicamente
en la compilación de producción, en el alcance `/playlog/`.

Después de que Vite compile, el script `postbuild` lee los nombres reales de
`dist` y genera `dist/sw.js`. Así se guardan desde la primera instalación el
HTML, el JavaScript, el CSS y los iconos, incluidos los nombres que Vite cambia
en cada compilación. No se sube `dist` al repositorio: lo genera el workflow.

La caché corresponde a una versión completa de la aplicación. Su nombre
cambia automáticamente si cambia cualquier archivo o el propio service
worker. Al activarse una versión nueva se borran solo las cachés anteriores
de Playlog en esta ruta; las cachés de otras aplicaciones se conservan.

Una actualización espera a que se cierren las ventanas de la versión anterior.
Esto evita sustituir el código mientras se está escribiendo una reseña. Tras
publicar una actualización, cerrar todas las pestañas de Playlog y la app
instalada y abrirla de nuevo cuando termine la instalación de esa versión.

## Qué ocurre sin conexión

Hay que abrir la aplicación al menos una vez con conexión y esperar a que el
service worker termine de instalarse. Después puede abrirse su interfaz sin
red. Tendencia, Catálogo y la ficha mantienen su estado `SinConexion`; la
Biblioteca puede mostrar los datos que ya están guardados en el dispositivo.

El service worker no guarda respuestas de FreeToGame ni modifica los hooks.
Los guardados y las reseñas siguen siendo responsabilidad del Context y de
`localStorage`, que ya están en el proyecto. La caché de la interfaz y los
datos personales de la biblioteca son dos almacenamientos distintos.

## Comprobar la compilación antes de publicar

```bash
npm run lint
npm run build
npm run preview
```

1. Abrir la dirección local de previsualización, por defecto
   `http://localhost:4173/playlog/#/`.
2. En las herramientas del navegador, revisar **Application → Manifest**:
   aparecen Playlog, sus iconos y el inicio dentro de `/playlog/`.
3. En **Application → Service Workers**, comprobar que `sw.js` está activo.
4. En **Cache Storage**, comprobar que la caché contiene `index.html` y los
   archivos `.js` y `.css` de `assets/`.
5. Activar **Offline**, recargar y comprobar que se ve la interfaz con
   `SinConexion`. Abrir Biblioteca y comprobar los datos previamente guardados.
6. Volver a poner el navegador en línea.

`npm run dev` no registra el service worker de esta tarea. Para comprobarlo
hay que usar la previsualización de `dist` o la página publicada.

## Probar la versión publicada en un móvil

1. Abrir [Playlog](https://dam-citm-26.github.io/playlog/#/) desde el navegador del móvil con conexión.
2. Instalar la app desde la opción que ofrezca ese navegador. En Safari de
   iPhone, usar **Compartir → Añadir a la pantalla de inicio**.
3. Abrirla desde su icono y recorrer Tendencia, Catálogo, una ficha y Biblioteca.
4. Marcar un juego, elegir las estrellas y escribir una reseña. Guardar, cerrar la app y abrirla otra vez.
5. Comprobar que siguen el estado del juego, la valoración y la reseña.
6. Con la interfaz ya almacenada, activar modo avión, cerrar la app y volver
   a abrirla. Debe verse la interfaz y su estado sin conexión.
7. Entrar en Biblioteca y comprobar que conserva los guardados.
8. Desactivar modo avión y comprobar la recuperación de los datos de la API.

Anotar el dispositivo, el navegador, la fecha, la URL y los resultados con capturas en el [registro de pruebas](lighthouse-movil.md) y el capítulo del sprint.

## Fuentes

- [MDN: aplicaciones instalables](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable).
- [MDN: estrategias de caché](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching).
- [MDN: el identificador del manifest](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/id).
- [MDN: registrar un service worker](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/register).
