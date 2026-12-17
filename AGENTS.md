# AGENTS.md · Playlog

Proyecto de Marc y Jie (equipo Chicharrón, DAM 2026–27). Aplicación React con Vite, diseño Mobile First y tema oscuro. Consultar el [README](README.md) y la [referencia](https://dam-citm-26.github.io/referencias/playlog/#/) antes de cambiar una pantalla.

## Alcance del Sprint 3

- Conservar Home con Recientes y el ranking, los filtros combinados de género y plataforma en el Buscador y las dos tarjetas por fila en móvil.
- Mantener el Buscador, la búsqueda, la ficha por ID, pestañas y página 404. Distinguir carga, error con reintento, falta de conexión y ausencia de resultados.
- Compartir los juegos guardados entre la ficha y Biblioteca. Conservar estado, estrellas y texto al cerrar y volver a abrir la aplicación.
- Mantener la publicación en GitHub Pages y la instalación como PWA. Tras la demo, limitar los cambios a correcciones y documentación del alcance acordado.

## Reparto de trabajo

| Persona | Áreas |
| --- | --- |
| Marc | API, adaptación de datos, hooks de consulta, Context, guardado, estados y filtros de Biblioteca. |
| Jie | Navegación, ficha y panel de reseña, estilos de navegación, tarjetas y pantallas, publicación, PWA y pruebas de filtros. |
| Ambos | Revisar las PR de la otra persona, probar la aplicación y documentar los resultados. Cada persona aporta al menos una prueba unitaria de una función pura. |

Coordinar los cambios de `DetalleJuego.jsx` y de los estilos compartidos. Revisar el estado de la rama antes de editar y conservar los cambios ajenos.

## Organización del código

- Componentes y pantallas en PascalCase, con el mismo nombre que su archivo. Variables, funciones y hooks en camelCase. Mantener el español y las convenciones del código existente.
- En `src/main.jsx`, conservar `HashRouter`. En `src/App.jsx`, mantener las rutas dentro de `BibliotecaProvider`. Usar `Layout` y `Outlet` para compartir la cabecera y las pestañas. En los enlaces internos usar rutas como `/biblioteca`.
- Centralizar las peticiones a RAWG en `src/data/api.js`. La clave va en `.env.local` (`VITE_RAWG_KEY`) y en el secret del repositorio, nunca en el código. Gestionar la carga, los errores y la conexión en `src/hooks/`. Usar datos ficticios únicamente para pruebas.
- Mantener las operaciones puras en `src/utils/`. Al actualizar la Biblioteca, conservar los campos sin cambios, evitar entradas duplicadas y devolver una lista nueva.
- Leer y escribir la clave `playlog-biblioteca-v2` desde `BibliotecaProvider`. Mantener el borrador en `useResena` hasta guardar. Al cancelar o pulsar Escape, conservar la reseña anterior.
- Crear un fichero `Nombre.module.css` para los estilos propios de cada componente. Mantener las variables y reglas comunes en `src/index.css`. Antes de retirar una clase global, buscar todos sus usos.
- Mantener etiquetas accesibles, foco visible, navegación por teclado y controles táctiles. Al cerrar el diálogo, devolver el foco al botón que lo abrió.
- Conservar la base `/playlog/` de Vite. El build genera el service worker a partir de `scripts/`. No editar ni subir `dist/`. La caché guarda la interfaz y excluye las respuestas de la API.

## Antes de integrar un cambio

1. Usar una tarjeta de Trello con persona y descripción. Crear una rama con el nombre de la tarea en minúsculas, sin tildes y con guiones.
2. Instalar las dependencias con `npm ci` en una copia limpia. Ejecutar `npm run lint`, `npx vitest run` y `npm run build`. Comprobar la generación de `dist/sw.js` si cambia la publicación.
3. Probar el recorrido afectado, incluida la vista móvil. Para datos guardados, comprobar que editar y cancelar conserva el contenido y que recargar mantiene la entrada correcta.
4. Actualizar la documentación afectada. Registrar el apoyo de IA, qué se revisó y qué se corrigió en el capítulo del sprint. Documentar únicamente resultados observados.
5. Enlazar la PR en Trello y mover la tarjeta a **To Code Review**. Pedir la revisión de la otra persona. Al integrar en `main`, moverla a **Done**.
