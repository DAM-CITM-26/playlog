# Publicación de Playlog

Responsable de esta tarea: Jie. Rama: `s3-publicar`.

## Qué hace la configuración

La aplicación se prepara para el repositorio `DAM-CITM-26/playlog`.
Su dirección prevista, una vez que termine el despliegue, es:

<https://dam-citm-26.github.io/playlog/#/>

`base: '/playlog/'` indica a Vite dónde están los archivos publicados.
`HashRouter` conserva las rutas de React detrás de `#`: por ejemplo,
`/playlog/#/catalogo`. Al recargar esa dirección, GitHub Pages recibe
`/playlog/` y sirve la aplicación. Los `Route`, `Link` y `NavLink` conservan
sus rutas internas (`/catalogo`, `/biblioteca`, etc.). No se añade
`/playlog/` a cada enlace.

El workflow revisa el código y compila los PR dirigidos a `main`.
Cuando se integra un PR en `main`, también publica la carpeta `dist`.
Las ramas de trabajo no se publican automáticamente.

## Activar Pages una vez

1. Abrir el repositorio en GitHub.
2. Entrar en **Settings → Pages → Build and deployment**.
3. En **Source**, seleccionar **GitHub Actions**. Si no se puede cambiar,
   debe hacerlo una persona con permiso para administrar el repositorio.
4. Integrar el PR después de la revisión de Marc.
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

- Entrar en Tendencia, Catálogo y Biblioteca con las pestañas.
- Abrir un juego desde una tarjeta y recargar su ficha.
- Recargar `#/catalogo` y `#/biblioteca` directamente.
- Abrir `#/ruta-inventada` y comprobar la página No encontrado.
- Comprobar que los archivos CSS, JavaScript e iconos no devuelven 404.
- Comprobar que la API responde desde la dirección publicada.

Estas comprobaciones se marcan como realizadas cuando se prueben en la URL
real. Preparar el workflow no demuestra que el despliegue ya haya terminado.

La instalación y la apertura sin conexión se añaden en la tarea `s3-pwa`.

## Fuentes de la configuración

- [Despliegue de Vite en GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages).
- [HashRouter de React Router](https://reactrouter.com/api/declarative-routers/HashRouter).
