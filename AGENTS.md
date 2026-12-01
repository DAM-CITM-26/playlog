# AGENTS.md - Playlog

## Proyecto

App Playlog (React + Vite). Referencia: https://dam-citm-26.github.io/referencias/playlog/
Diseño Mobile First y tema oscuro. Equipo de dos personas: navegación y datos.

## Estado y alcance

- Sprint 1: terminado. Tendencia, filtros, ranking, tarjetas y CSS Mobile First.
- Sprint 2: rutas con React Router, barra de pestañas, ficha por ID,
  ruta no encontrada, datos de API, carga, error y reintento.
- No anticipar persistencia, Context, localStorage ni publicación de Sprint 3.

## Responsabilidades

- Navegación: App.jsx, main.jsx, Layout, BarraPestanas, NoEncontrado,
  rutas, enlaces, docs/rutas.md y esta guía.
- Datos: src/data/api.js, src/hooks/useJuegos.js, src/hooks/useJuego.js,
  adaptación de datos, estados de red, documentación de datos.
- Integración: conectar DetalleJuego y Catalogo a hooks sin reemplazar
  el trabajo de la otra persona por código duplicado.

## Arquitectura y reglas

- `src/components/`: presentación por props, sin fetch ni efectos.
- `src/pages/`: pantallas que componen componentes y hooks.
- `src/hooks/`: estado y efectos (incluidos filtros del Sprint 1).
- `src/utils/`: funciones puras.
- `src/data/api.js`: único acceso a la API mediante fetch.
- `src/App.jsx`: Routes y Route, con layout compartido y Outlet.
- Usar Link, NavLink, useNavigate, useParams; nunca cambiar el DOM a mano.
- `useEffect` solo para sincronizar con elementos externos; limpiar efectos.
- Accesibilidad: nombres en enlaces y botones, foco visible.
- Una tarea Trello = una rama + un PR revisado por la otra persona.

## Integración pendiente

En esta entrega de navegación, Catalogo y DetalleJuego usan provisionalmente
`src/data/juegos.js`. El responsable de datos debe reemplazar esa fuente
por `useJuegos()` y `useJuego(id)` cuando se integre la API.
`src/pages/Biblioteca.jsx` es provisional: el contenido depende del sprint.
La versión final del Sprint 2 no debe depender de datos fijos del ejemplo.

## Comprobaciones antes de cada PR

1. `npm install` tras añadir dependencias.
2. `npm run lint` y `npm run build`.
3. Verificar `/`, `/catalogo`, `/juego/1`, `/juego/99999`, `/ruta-inventada`.
4. Probar enlaces, pestañas, atrás y pantalla móvil de Chrome.
5. Tras integrar la API, verificar carga, error, reintento y estado vacío.
6. Actualizar README.md, docs/componentes.md, docs/datos.md y docs/rutas.md.
