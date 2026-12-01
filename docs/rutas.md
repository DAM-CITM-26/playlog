# Rutas de Playlog - Sprint 2

## Arbol de rutas

```text
BrowserRouter
└── Layout (Cabecera + Outlet + BarraPestanas)
    ├── /                → Tendencia
    ├── /catalogo         → Catalogo
    ├── /biblioteca       → Biblioteca (contenido provisional)
    ├── /juego/:id        → DetalleJuego
    └── *                 → NoEncontrado (404)
```

La navegación usa React Router con URLs reales. El layout compartido
mantiene la cabecera y la barra de pestañas en todas las rutas.

## Tabla de rutas

| Ruta | Pantalla | Componente | Funcionamiento |
|---|---|---|---|
| `/` | Tendencia | `src/pages/Tendencia.jsx` | Pantalla inicial, ranking y filtros del Sprint 1 |
| `/catalogo` | Catalogo | `src/pages/Catalogo.jsx` | Listado provisional; el equipo de datos conectara la API |
| `/biblioteca` | Biblioteca | `src/pages/Biblioteca.jsx` | Ruta activa; contenido pendiente segun el sprint |
| `/juego/:id` | Detalle del juego | `src/pages/DetalleJuego.jsx` | `useParams()` obtiene el ID; validacion temporal contra datos locales |
| `*` | No encontrado | `src/pages/NoEncontrado.jsx` | Cualquier ruta desconocida muestra 404 y permite volver |

## Navegacion entre pantallas

- `BrowserRouter` envuelve la app en `src/main.jsx`.
- `Routes` y `Route` definen rutas en `src/App.jsx`.
- `Layout` contiene un `Outlet` para la pantalla activa.
- `BarraPestanas` usa `NavLink` y marca la pestana activa.
- `TarjetaJuego` usa `Link` para abrir `/juego/:id`.
- `DetalleJuego` usa `useParams` para recuperar el ID y `useNavigate` para volver.
- `NoEncontrado` usa `useNavigate` para volver a la pantalla de Tendencia.

## Casos que comprobar

1. En `/` se muestran las tarjetas del Sprint 1 con dos columnas en movil.
2. Pulsar una tarjeta abre `/juego/1` y permite volver.
3. `/juego/99999` muestra No encontrado, no una pantalla en blanco.
4. `/cualquier-ruta` muestra No encontrado.
5. Las tres pestanas cambian la URL sin recargar la pagina.
6. El foco es visible y cada enlace/boton tiene texto accesible.

## Dependencia de la rama de datos

`Catalogo.jsx` y `DetalleJuego.jsx` usan provisionalmente `JUEGOS`
para verificar la navegacion. La otra persona reemplazara el acceso
local por los hooks `useJuegos()` y `useJuego(id)` con `api.js`.
Solo cuando este integrado se probara un ID inexistente con respuesta 404
real de la API. No implementar `fetch` en las pantallas.

**Nota de despliegue:** BrowserRouter funciona con Vite en desarrollo.
Para publicar en GitHub Pages en el Sprint 3 sera necesario resolver
las recargas directas de rutas (servidor con fallback o un cambio coordinado
al modo hash). No se implementa publicacion en Sprint 2.
