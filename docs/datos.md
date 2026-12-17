# Modelo de datos

## Juego de RAWG

Los juegos llegan de la API de RAWG y `adaptarJuego` los pasa a este modelo, que utilizan Home, Buscador y la ficha.

| Campo | Tipo | Ejemplo |
|---|---|---|
| `id` | número (el id de RAWG) | `3328` |
| `titulo` | texto | `"The Witcher 3: Wild Hunt"` |
| `plataformas` | lista de textos | `["PC", "PlayStation", "Xbox"]` |
| `genero` | texto en español; si tiene varios, separados por ` / ` | `"Acción / RPG"` |
| `valoracionMedia` | número de 0 a 5, o `null` si nadie lo ha votado | `4.6` |
| `tendencia` | número en Home (más alto = más popular) y `null` en otras consultas | `39` |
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

## Sin conexión

- Las peticiones van con `cache: 'no-store'`: el navegador no reutiliza respuestas guardadas, así que sin conexión no aparece ningún juego «viejo».
- `useConexion()` (`src/hooks/useConexion.js`) avisa cuando se va o vuelve internet. Sin conexión, Home, Buscador y la ficha enseñan `SinConexion` y ninguna tarjeta; al volver, los juegos se piden otra vez solos.

## Entrada de Biblioteca

Cada juego que se marca o se reseña genera una entrada local. Este ejemplo usa una puntuación y un comentario ficticios para ilustrar el formato.

```json
{
  "juegoId": 3328,
  "titulo": "The Witcher 3: Wild Hunt",
  "genero": "Acción / RPG",
  "imagen": "https://media.rawg.io/media/crop/600/400/games/...",
  "plataformas": ["PC", "PlayStation", "Xbox"],
  "estado": "Jugando",
  "valoracion": 5,
  "resena": "Me encanta la historia."
}
```

| Campo | Tipo | Uso |
| --- | --- | --- |
| `juegoId` | Número | Coincide con el `id` del juego y evita duplicados. |
| `titulo`, `genero`, `imagen`, `plataformas` | Texto y lista | Se copian del juego al crear la entrada, para pintar Biblioteca y Recientes sin pedirlos otra vez. |
| `estado` | Texto | «Jugado», «Jugando» o «Quiero jugar». El último es el valor inicial si se guarda una reseña sin elegir estado. |
| `valoracion` | Número | De 1 a 5 estrellas personales. El 0 indica que aún no se ha puntuado. |
| `resena` | Texto | Comentario personal. Empieza como cadena vacía. |

La puntuación personal pertenece a la biblioteca de ese dispositivo. La media del juego, `valoracionMedia`, es la de RAWG.

## Cómo se comparte y se guarda

[BibliotecaProvider](../src/context/BibliotecaProvider.jsx) inicializa la lista con `useState(cargar)`. Lee la clave `playlog-biblioteca-v2` de `localStorage` y recupera el array mediante `JSON.parse`. Si la clave no existe, empieza con una lista vacía. Cada vez que cambia la lista, un efecto la guarda con `JSON.stringify`. La clave lleva `v2` porque los id de RAWG no coinciden con los de FreeToGame, que se usaba antes.

La ficha, Biblioteca y Home acceden al mismo [Context](../src/context/biblioteca-context.js) con `useContext`. Las operaciones se apoyan en [funciones puras](../src/utils/biblioteca.js).

| Función | Comportamiento |
| --- | --- |
| `buscarEntrada` | Busca por ID. Devuelve `undefined` si el juego no está guardado. |
| `actualizarEntrada` | Crea una entrada o combina los cambios con la anterior. Devuelve una lista nueva y deja una sola entrada por juego, colocada al final. |
| `filtrarPorEstado` | Devuelve las entradas del estado elegido. «Todos» devuelve la lista completa. |
| `recientes` | Devuelve las últimas entradas tocadas, de la más nueva a la más vieja. Home las muestra en Recientes. |

Por ejemplo, cambiar de «Jugando» a «Jugado» conserva las estrellas y el comentario. Editar la reseña conserva el estado.

La Biblioteca lee la lista local incluso sin red. Para abrir una ficha completa se necesita conexión. La caché del [service worker](pwa.md) guarda archivos de la interfaz, mientras que los datos personales se conservan en el almacenamiento local del navegador.
