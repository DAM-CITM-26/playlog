# Modelo de datos

## Juego de FreeToGame

Los juegos llegan de la API de FreeToGame y `adaptarJuego` los pasa a este modelo, que utilizan Tendencia, Catálogo y la ficha.

| Campo | Tipo | Ejemplo |
|---|---|---|
| `id` | número (el id de FreeToGame) | `517` |
| `titulo` | texto | `"Lost Ark"` |
| `plataformas` | lista de textos (`PC`, `Navegador`) | `["PC"]` |
| `genero` | texto (el de FreeToGame; algunos pasados a español: `Estrategia`, `Deportes`, `Carreras`, `Lucha`, `Cartas`, `RPG de acción`, `Fantasía`) | `"RPG de acción"` |
| `valoracionMedia` | número o `null` (FreeToGame no la trae, así que siempre es `null`) | `null` |
| `tendencia` | número en Tendencia y `null` en otras consultas | `398` |
| `descripcion` | texto | `"Smilegate's free-to-play multiplayer ARPG..."` |
| `imagen` | texto (dirección de la carátula) | `"https://www.freetogame.com/g/517/thumbnail.jpg"` |

```json
{
  "id": 517,
  "titulo": "Lost Ark",
  "plataformas": ["PC"],
  "genero": "RPG de acción",
  "valoracionMedia": null,
  "tendencia": 398,
  "descripcion": "Smilegate's free-to-play multiplayer ARPG...",
  "imagen": "https://www.freetogame.com/g/517/thumbnail.jpg"
}
```

## Cómo llega de FreeToGame

| FreeToGame | Nuestro modelo |
|---|---|
| `id` | `id` |
| `title` | `titulo` |
| `platform` (`"PC (Windows), Web Browser"`) | `plataformas` (`["PC", "Navegador"]`) |
| `genre` | `genero` (traducido si está en la lista de `adaptarJuego`) |
| `short_description` | `descripcion` |
| `thumbnail` | `imagen` |
| — | `valoracionMedia: null` |
| la posición en `?sort-by=popularity` | `tendencia` (lo pone `ponerTendencia`) |

## Qué se pide a la API (`src/data/api.js`)

| Función | Dirección | La usa |
|---|---|---|
| `pedirJuegos()` | `https://www.freetogame.com/api/games` | Catálogo (con `useJuegos()`) |
| `pedirJuegos('popularity')` | `https://www.freetogame.com/api/games?sort-by=popularity` | Tendencia (con `useJuegos('popularity')`) |
| `pedirJuego(id)` | `https://www.freetogame.com/api/game?id=517` | Ficha `/juego/:id` (con `useJuego(id)`); si no existe devuelve `null` |

## De dónde salen los datos

- Todas las tarjetas (Tendencia y Catálogo) y la ficha salen de FreeToGame a través de `src/data/api.js`. Ya no hay datos de ejemplo en el código.
- Las peticiones van con `cache: 'no-store'`: el navegador no reutiliza respuestas guardadas, así que sin conexión no aparece ningún juego «viejo».
- `useConexion()` (`src/hooks/useConexion.js`) avisa cuando se va o vuelve internet. Sin conexión, Tendencia, Catálogo y la ficha enseñan `SinConexion` y ninguna tarjeta; al volver, los juegos se piden otra vez solos.

## Entrada de Biblioteca

Cada juego que se marca o se reseña genera una entrada local. Este ejemplo usa una puntuación y un comentario ficticios para ilustrar el formato.

```json
{
  "juegoId": 517,
  "titulo": "Lost Ark",
  "genero": "RPG de acción",
  "estado": "Jugando",
  "valoracion": 5,
  "resena": "Me ha gustado jugar en equipo."
}
```

| Campo | Tipo | Uso |
| --- | --- | --- |
| `juegoId` | Número | Coincide con el `id` del juego y evita duplicados. |
| `titulo`, `genero` | Texto | Se copian del juego al crear la entrada. |
| `estado` | Texto | «Jugado», «Jugando» o «Quiero jugar». El último es el valor inicial si se guarda una reseña sin elegir estado. |
| `valoracion` | Número | De 1 a 5 estrellas personales. El 0 indica que aún no se ha puntuado. |
| `resena` | Texto | Comentario personal. Empieza como cadena vacía. |

La puntuación personal pertenece a la biblioteca de ese dispositivo. La media del juego, `valoracionMedia`, permanece en `null` porque la API no la proporciona.

## Cómo se comparte y se guarda

[BibliotecaProvider](../src/context/BibliotecaProvider.jsx) inicializa la lista con `useState(cargar)`. Lee la clave `playlog-biblioteca` de `localStorage` y recupera el array mediante `JSON.parse`. Si la clave no existe, empieza con una lista vacía. Cada vez que cambia la lista, un efecto la guarda con `JSON.stringify`.

La ficha y Biblioteca acceden al mismo [Context](../src/context/biblioteca-context.js) con `useContext`. Las operaciones se apoyan en [funciones puras](../src/utils/biblioteca.js).

| Función | Comportamiento |
| --- | --- |
| `buscarEntrada` | Busca por ID. Devuelve `undefined` si el juego no está guardado. |
| `actualizarEntrada` | Crea una entrada o combina los cambios con la anterior. Devuelve una lista nueva y deja una sola entrada por juego. |
| `filtrarPorEstado` | Devuelve las entradas del estado elegido. «Todos» devuelve la lista completa. |

Por ejemplo, cambiar de «Jugando» a «Jugado» conserva las estrellas y el comentario. Editar la reseña conserva el estado.

La Biblioteca lee la lista local incluso sin red. Para abrir una ficha completa se necesita conexión. La caché del [service worker](pwa.md) guarda archivos de la interfaz, mientras que los datos personales se conservan en el almacenamiento local del navegador.
