# Publicación de Playlog

Responsable de esta tarea: Jie. Rama `s3-publicar2`. [Configuración inicial](https://github.com/DAM-CITM-26/playlog/pull/21) y [corrección del workflow y del service worker](https://github.com/DAM-CITM-26/playlog/pull/29).

## Qué hace la configuración

[Abrir Playlog en GitHub Pages](https://dam-citm-26.github.io/playlog/#/).

El 16/12/2026, la [ejecución de GitHub Actions](https://github.com/DAM-CITM-26/playlog/actions/runs/49829922763) del commit [`fe14cc6`](https://github.com/DAM-CITM-26/playlog/commit/fe14cc68a25dbd8ce022212738bf0020e2b939c3) terminó con éxito en los trabajos `comprobar` y `publicar`.

`base: '/playlog/'` indica a Vite dónde están los archivos publicados.
`HashRouter` conserva las rutas de React detrás de `#`: por ejemplo,
`/playlog/#/catalogo`. Al recargar esa dirección, GitHub Pages recibe
`/playlog/` y sirve la aplicación. Los `Route`, `Link` y `NavLink` conservan
sus rutas internas (`/catalogo`, `/biblioteca`, etc.). No se añade
`/playlog/` a cada enlace.

El [workflow](../.github/workflows/publicar.yml) usa Node.js 22 en Ubuntu. Para las PR dirigidas a `main` ejecuta `npm ci`, `npm run lint` y `npm run build`. El paso `postbuild` llama a [generar-service-worker.mjs](../scripts/generar-service-worker.mjs) para crear `dist/sw.js`. Las pruebas de Vitest se ejecutan por separado. El paso de compilación recibe la clave de RAWG del secret `VITE_RAWG_KEY` del repositorio (Settings → Secrets and variables → Actions); sin ella, la web publicada no carga juegos.

Cuando se integra un cambio en `main`, el workflow sube `dist/` y publica su contenido en Pages. También admite una ejecución manual sobre `main`.

## Activar Pages una vez

1. Abrir el repositorio en GitHub.
2. Entrar en **Settings → Pages → Build and deployment**.
3. En **Source**, seleccionar **GitHub Actions**. Si no se puede cambiar,
   debe hacerlo una persona con permiso para administrar el repositorio.
4. Integrar la PR después de la revisión de la otra persona del equipo.
5. Comprobar que **Actions → Comprobar y publicar Playlog** termina en verde.
6. Abrir la dirección indicada por el trabajo `publicar`.

Si el workflow ya pasó antes de activar Pages, se puede volver a ejecutar
desde **Actions → Comprobar y publicar Playlog → Run workflow**, sobre `main`.

## Comprobación local

```bash
npm ci
npm run lint
npm run build
npm run preview
```

Abrir la dirección que muestra Vite con `/playlog/#/`. Por defecto, la
previsualización suele ser `http://localhost:4173/playlog/#/`.
En desarrollo, usar también la ruta `/playlog/` que muestra Vite.

## Comprobación después de publicar

- Entrar en Home, Buscador y Biblioteca con las pestañas.
- Abrir un juego desde una tarjeta y recargar su ficha.
- Recargar `#/catalogo` y `#/biblioteca` directamente.
- Abrir `#/ruta-inventada` y comprobar la página No encontrado.
- Comprobar que los archivos CSS, JavaScript e iconos no devuelven 404.
- Comprobar que la API responde desde la dirección publicada.

Registrar las comprobaciones en [Lighthouse y móvil](lighthouse-movil.md). La [guía de instalación](pwa.md) explica cómo probar la apertura sin conexión.

## Fuentes de la configuración

- [Despliegue de Vite en GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages).
- [HashRouter de React Router](https://reactrouter.com/api/declarative-routers/HashRouter).
