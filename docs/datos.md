# Modelo de datos

## Juego

Los juegos llegan de la API de FreeToGame y `adaptarJuego` los pasa a este modelo, que es el que usan todas las pantallas.

| Campo | Tipo | Ejemplo |
|---|---|---|
| `id` | número (el id de FreeToGame) | `517` |
| `titulo` | texto | `"Lost Ark"` |
| `plataformas` | lista de textos (`PC`, `Navegador`) | `["PC"]` |
| `genero` | texto (el de FreeToGame; algunos pasados a español: `Estrategia`, `Deportes`, `Carreras`, `Lucha`, `Cartas`, `RPG de acción`, `Fantasía`) | `"RPG de acción"` |
| `valoracionMedia` | número o `null` (FreeToGame no la trae, así que siempre es `null`) | `null` |
| `tendencia` | número (más alto = más popular; sale del orden de popularidad de FreeToGame) | `398` |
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
- `useConexion()` (`src/hooks/useConexion.js`) avisa cuando se va o vuelve internet. Sin conexión, las pantallas enseñan `SinConexion` y ninguna tarjeta; al volver, los juegos se piden otra vez solos.
