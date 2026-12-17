# Playlog

[**Abrir Playlog**](https://dam-citm-26.github.io/playlog/#/) · [Referencia de clase](https://dam-citm-26.github.io/referencias/playlog/#/)

Playlog es una aplicación para descubrir videojuegos y llevar una biblioteca personal. La desarrollamos Marc y Jie, del equipo Chicharrón, con React y Vite para DAM 2026–27.

## Cómo usar Playlog

1. En **Home** ves tus últimos juegos guardados y los diez más populares. En **Buscador** puedes elegir un género, filtrar por plataforma o buscar cualquier juego de RAWG.
2. Abre la ficha de un juego y marca **Jugado**, **Jugando** o **Quiero jugar**.
3. Pulsa **Escribir reseña**. Puedes elegir de una a cinco estrellas, escribir un comentario o hacer ambas cosas. Al guardar, la reseña aparece debajo de los estados.
4. En **Biblioteca**, filtra por estado y pulsa un título para volver a la ficha. Si editas la reseña y cancelas, se conserva la versión guardada.

La biblioteca se guarda en el navegador de ese dispositivo. Borrar los datos del sitio puede eliminar los juegos y las reseñas. No hay sincronización entre dispositivos.

## Instalar en el móvil

Abre [Playlog](https://dam-citm-26.github.io/playlog/#/) con conexión. Usa la opción de instalación del navegador. En Safari para iPhone, abre **Compartir → Añadir a la pantalla de inicio**. Abre la aplicación desde el icono con conexión la primera vez.

Cuando el service worker haya guardado los archivos, podrás abrir la interfaz y consultar la Biblioteca sin red. Home, Buscador y las fichas necesitan conexión para pedir los datos a RAWG.

## Ejecutar en local

Usamos Node.js 22 en GitHub Actions. Los juegos vienen de [RAWG](https://rawg.io), que pide una clave gratuita ([rawg.io/apidocs](https://rawg.io/apidocs)). Guárdala en un archivo `.env.local` en la raíz, que no se sube al repositorio:

```bash
VITE_RAWG_KEY=tu-clave
```

Desde la raíz del proyecto, con Node.js y npm instalados, ejecuta lo siguiente.

```bash
npm ci
npm run dev
```

Abre la dirección que muestra Vite con la base `/playlog/`. Para comprobar el diseño móvil, activa la vista de dispositivo en el navegador.

| Comando | Qué hace |
| --- | --- |
| `npm run lint` | Revisa el código con ESLint. |
| `npx vitest run` | Ejecuta todas las pruebas unitarias una vez. |
| `npm run build` | Genera la versión de producción en `dist/`. El paso `postbuild` crea `dist/sw.js`. |
| `npm run preview` | Sirve la última compilación local. Ejecuta antes el build. |

En PowerShell, si la política de scripts bloquea `npx.ps1` o `npm.ps1`, usa `npx.cmd` o `npm.cmd`. Para probar el service worker usa la versión de producción, en Pages o con `npm run preview`.

## Estructura del proyecto

| Carpeta | Contenido |
| --- | --- |
| `src/pages/` | Home (`Tendencia.jsx`), Buscador (`Catalogo.jsx`), Biblioteca, ficha y página 404. |
| `src/components/` | Navegación, tarjetas, filtros, avisos y panel de reseña. |
| `src/context/` | Estado compartido de la biblioteca y persistencia en localStorage. |
| `src/hooks/` | Peticiones, estado de conexión y borrador de reseña. |
| `src/data/` | Acceso a la API de RAWG. |
| `src/utils/` | Adaptación de datos, filtros, búsqueda, operaciones de biblioteca y pruebas. |
| `public/` | Manifest, iconos y favicon. |
| `scripts/` | Plantilla y generador del service worker. |
| `.github/workflows/` | Comprobación y publicación en GitHub Pages. |
| `docs/` | Documentación técnica y procedimientos de prueba. |

## Documentación

- [Componentes](docs/componentes.md) · [Rutas](docs/rutas.md) · [Datos y biblioteca](docs/datos.md)
- [Reseñas](docs/resena.md) · [CSS Modules](docs/css-jie.md)
- [Publicación](docs/publicacion.md) · [Instalación y uso sin conexión](docs/pwa.md)
- [Pruebas de filtros](docs/pruebas-jie.md) · [Lighthouse, accesibilidad y móvil](docs/lighthouse-movil.md)

## Trabajo en equipo

Cada tarea tiene una tarjeta de Trello, una persona responsable y una rama. La otra persona revisa la pull request antes de integrarla en `main`. Las convenciones del proyecto están en [AGENTS.md](AGENTS.md).
