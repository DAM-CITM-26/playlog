# Modelo de datos

## Juego

Los juegos llegan de la API de RAWG y `adaptarJuego` los pasa a este modelo, que es el que usan todas las pantallas.

| Campo | Tipo | Ejemplo |
|---|---|---|
| `id` | número (el id de RAWG) | `3328` |
| `titulo` | texto | `"The Witcher 3: Wild Hunt"` |
| `plataformas` | lista de textos | `["PC", "PlayStation", "Xbox"]` |
| `genero` | texto en español; si tiene varios, separados por ` / ` | `"Acción / RPG"` |
| `valoracionMedia` | número de 0 a 5, o `null` si nadie lo ha votado | `4.6` |
| `tendencia` | número (más alto = más popular) en Home; `null` en el resto | `39` |
| `descripcion` | texto (en inglés; solo llega en la ficha, en las listas es `""`) | `"The third game in a series..."` |
| `imagen` | texto (dirección de la imagen recortada) o `null` | `"https://media.rawg.io/media/crop/600/400/games/..."` |

## Cómo llega de RAWG

| RAWG | Nuestro modelo |
|---|---|
| `id` | `id` |
| `name` | `titulo` |
| `parent_platforms` (`[{ platform: { name: "PC" } }]`) | `plataformas` (`["PC"]`) |
| `genres` (`[{ name: "Action" }, { name: "RPG" }]`) | `genero` (`"Acción / RPG"`) |
| `rating` | `valoracionMedia` (un `0` pasa a `null`) |
| `description_raw` | `descripcion` |
| `background_image` | `imagen` (en versión 600×400, que pesa menos) |
| la posición en la lista | `tendencia` (lo pone `ponerTendencia`) |

## Qué se pide a la API (`src/data/api.js`)

| Función | Dirección | La usa |
|---|---|---|
| `pedirJuegos('popularity')` | `/games?ordering=-added&page_size=40&page=1` | Home (con `useJuegos('popularity')`) |
| `pedirJuegos()` | la misma, páginas 1, 2 y 3 (120 juegos) | Buscador (con `useJuegos()`) |
| `pedirBusqueda(texto)` | `/games?search=elden&search_precise=true&page_size=40` | Buscador al escribir (con `useBusqueda(texto)`): busca en todo RAWG |
| `pedirJuego(id)` | `/games/3328` | Ficha `/juego/:id` (con `useJuego(id)`); si no existe devuelve `null` |

Todas empiezan por `https://api.rawg.io/api` y llevan `key=` con nuestra clave.

## La clave de RAWG

- Se saca gratis en [rawg.io/apidocs](https://rawg.io/apidocs).
- En local va en el archivo `.env.local`, que no se sube: `VITE_RAWG_KEY=la-clave`.
- En GitHub Pages sale del secret `VITE_RAWG_KEY`, que usa `.github/workflows/publicar.yml` al compilar.
- RAWG pide un enlace a su web en las páginas que usan sus datos: está al final de `Layout`.

## Entrada de la biblioteca

Se guarda en `localStorage` con la clave `playlog-biblioteca-v2`.

| Campo | Qué es |
|---|---|
| `juegoId`, `titulo`, `genero`, `imagen`, `plataformas` | copiados del juego, para pintar la lista sin pedirlos otra vez |
| `estado` | `Jugado`, `Jugando` o `Quiero jugar` |
| `valoracion` | de 0 a 5 (0 = sin puntuar) |
| `resena` | texto |

## Sin conexión

- Las peticiones van con `cache: 'no-store'`: el navegador no reutiliza respuestas guardadas, así que sin conexión no aparece ningún juego «viejo».
- `useConexion()` (`src/hooks/useConexion.js`) avisa cuando se va o vuelve internet. Sin conexión, las pantallas enseñan `SinConexion` y ninguna tarjeta; al volver, los juegos se piden otra vez solos.
