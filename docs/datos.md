# Modelo de datos

## Juego

| Campo | Tipo | Ejemplo |
|---|---|---|
| `id` | número | `1` |
| `titulo` | texto | `"Ecos de Neón"` |
| `plataformas` | lista de textos (`PC`, `PlayStation`, `Xbox`, `Switch`) | `["PC", "PlayStation"]` |
| `genero` | texto (`Acción`, `Aventura`, `RPG`, `Deportes`, `Estrategia`) | `"Acción"` |
| `valoracionMedia` | número (0-5, con un decimal) | `4.5` |
| `tendencia` | número (más alto = más en tendencia; con la API sale del orden de popularidad de FreeToGame) | `98` |
| `descripcion` | texto | `"Un shooter rápido en una ciudad de neón donde cada bala cuenta."` |

```json
{
  "id": 1,
  "titulo": "Cyberpunck2077",
  "plataformas": ["PC", "PlayStation"],
  "genero": "Acción",
  "valoracionMedia": 4.5,
  "tendencia": 98,
  "descripcion": "Un shooter rápido en una ciudad de neón donde cada bala cuenta."
}
```

## De dónde salen los datos

- Todas las tarjetas (Tendencia y Catálogo) y la ficha salen de FreeToGame a través de `src/data/api.js`; ninguna pantalla usa ya `src/data/juegos.js`.
- Las peticiones van con `cache: 'no-store'`: el navegador no reutiliza respuestas guardadas, así que sin conexión no aparece ningún juego «viejo».
- `useConexion()` (`src/hooks/useConexion.js`) avisa cuando se va o vuelve internet. Sin conexión, las pantallas enseñan `SinConexion` y ninguna tarjeta; al volver, los juegos se piden otra vez solos.
