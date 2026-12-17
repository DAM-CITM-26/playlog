# Rutas de Playlog - Sprint 3

## Organización

`HashRouter` envuelve la aplicación en `src/main.jsx`. `App.jsx` mantiene
las rutas dentro de `BibliotecaProvider`, por lo que la ficha y la
Biblioteca comparten los guardados.

Todas las pantallas usan `Layout`, que conserva `Cabecera` y
`BarraPestanas`. Su `Outlet` es el lugar donde React Router muestra la
pantalla correspondiente a la ruta.

## Tabla de rutas

| Ruta interna | Dirección dentro de la app | Pantalla | Funcionamiento |
|---|---|---|---|
| `/` | `#/` | `Tendencia.jsx` | Home: Recientes de la biblioteca y ranking de los diez juegos más populares de la API |
| `/catalogo` | `#/catalogo` | `Catalogo.jsx` | Buscador: baldosas de género, chips de plataforma y búsqueda en todo RAWG con `useBusqueda` |
| `/biblioteca` | `#/biblioteca` | `Biblioteca.jsx` | Lee el Context y filtra los guardados por Jugado, Jugando o Quiero jugar |
| `/juego/:id` | `#/juego/:id` | `DetalleJuego.jsx` | Lee el ID con `useParams()`, pide el juego con `useJuego(id)` y permite cambiar el estado, consultar la reseña guardada y editarla |
| `*` | Cualquier ruta desconocida detrás de `#` | `NoEncontrado.jsx` | Muestra 404 y permite volver a Home |

Home, Buscador y la ficha contemplan carga, fallo de petición y falta
de conexión. Si la API indica que un juego no existe, la ficha también
muestra `NoEncontrado`. Las pantallas acceden a RAWG mediante los hooks y las funciones de `src/data/api.js`.

## Navegación entre pantallas

- `Routes` y `Route` definen las rutas en `App.jsx`.
- `BarraPestanas` usa `NavLink` para enlazar las tres secciones.
- `TarjetaJuego` y `FilaJuego` usan `Link` para abrir la ficha de ese juego.
- Los juegos guardados en Biblioteca también enlazan a su ficha.
- `DetalleJuego` usa `useNavigate` para el botón que vuelve al Buscador.
- `NoEncontrado` permite regresar a Home.

## Reseñas dentro de la ficha

El botón **Escribir reseña** abre un diálogo en la propia ficha. Guardar o cancelar mantiene la dirección `#/juego/:id`. Si hay una puntuación o un comentario guardado, se muestran debajo de los chips y el botón pasa a llamarse **Editar reseña**. El panel no necesita una ruta adicional.

## Por qué se usa HashRouter

GitHub Pages sirve archivos estáticos. Con HashRouter, una dirección como
`https://dam-citm-26.github.io/playlog/#/catalogo` solicita al servidor
`/playlog/`; React Router interpreta después `/catalogo` en el navegador.
Así se puede abrir o recargar una ficha sin pedir a Pages un archivo que
no existe en el servidor.

La parte `/playlog/` es la base de publicación de Vite. Los enlaces de
React siguen usando `/catalogo`, `/biblioteca` y `/juego/:id`, sin añadir
esa base ni escribir `#` a mano.

## Casos que comprobar

1. Abrir `#/` y comprobar las dos columnas de tarjetas en móvil.
2. Pulsar una tarjeta de la API, recargar su dirección `#/juego/ID` y volver.
3. Abrir la ficha de un ID inexistente y distinguir No encontrado de un fallo
   de red al pedir los datos.
4. Abrir `#/ruta-inventada` y volver a Home desde No encontrado.
5. Cambiar entre las tres pestañas y usar Atrás y Adelante del navegador.
6. Recargar `#/catalogo` y `#/biblioteca` directamente.
7. Cambiar el estado de un juego y comprobar que aparece en Biblioteca.
8. Navegar con Tab y comprobar el foco y los nombres de enlaces y botones.
9. Guardar una reseña, volver desde Biblioteca y comprobar que la ficha muestra lo guardado. Editar y cancelar sin cambiar la dirección.

[Aplicación en GitHub Pages](https://dam-citm-26.github.io/playlog/#/) · [Publicación](publicacion.md) · [Panel de reseña](resena.md)

## Referencias

- [HashRouter de React Router](https://reactrouter.com/api/declarative-routers/HashRouter).
- [Vite en GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages).
