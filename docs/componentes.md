# Componentes de Playlog

Las pantallas están en [src/pages](../src/pages/) y las piezas reutilizables en [src/components](../src/components/). Cada componente tiene un archivo JSX con su nombre.

## Estructura común

| Componente | Responsabilidad |
| --- | --- |
| [App](../src/App.jsx) | Declara las rutas y las envuelve en el proveedor de Biblioteca. |
| [BibliotecaProvider](../src/context/BibliotecaProvider.jsx) | Recibe `children` y comparte `biblioteca`, `buscar` y `actualizar`. Sincroniza los cambios con localStorage. |
| Layout | Mantiene la cabecera y las pestañas mientras cambia el contenido del `Outlet`. |
| Cabecera | Muestra Playlog, el enlace a Tendencia y la etiqueta del sprint. |
| BarraPestanas | Usa `NavLink` para marcar la pestaña activa entre Tendencia, Catálogo y Biblioteca. |

## Pantallas

| Pantalla | Estado y datos | Interacción |
| --- | --- | --- |
| Tendencia | `useJuegos('popularity')`, plataforma y género. | Obtiene las plataformas y hasta cinco géneros frecuentes. Aplica `filtrarJuegos` y después `masPopulares` para mostrar hasta diez resultados. |
| Catalogo | `useJuegos()` y texto del buscador. | `buscarJuegos` filtra los títulos cargados. El contador y la lista se actualizan al escribir. |
| DetalleJuego | `useParams()`, `useJuego(id)` y `BibliotecaContext`. | Muestra la ficha, permite cambiar de estado y conecta el panel con la entrada guardada. |
| Biblioteca | Lista compartida y filtro local, inicialmente «Todos». | `filtrarPorEstado` selecciona las filas. Cada una muestra el título, el estado y, si existe, la puntuación. El título lleva a la ficha. |
| NoEncontrado | Prop opcional `mensaje`. | Explica si falta la página o el juego y permite volver a Tendencia. |

## Componentes y props

| Componente | Props principales | Uso |
| --- | --- | --- |
| Chips | `opciones`, `valor`, `onCambio` | Botones de filtro o estado. Comunica la selección al padre y la identifica con `aria-pressed`. |
| ListaJuegos | `juegos`, `mostrarPuesto`, `conEnlace`, `vacio` | Renderiza dos tarjetas por fila o un aviso si la lista está vacía. Catálogo oculta el puesto. |
| TarjetaJuego | `juego`, `puesto`, `conEnlace` | Reúne portada, título, género, plataformas y valoración disponible. Puede enlazar a la ficha. |
| Portada | `juego`, `className` | Elige un color y un icono según el género. La ficha puede ajustar su presentación. |
| Plataformas | `plataformas` | Muestra las plataformas del juego. |
| Valoracion | `valor` | Muestra la media si hay un número. Cuando es nula, omite el indicador. |
| PanelResena | `titulo`, `entrada`, `onGuardar` | Muestra la reseña guardada y abre el diálogo para escribir o editar estrellas y texto. |
| Cargando | `texto` | Informa de que la petición sigue en curso. |
| ErrorCarga | `mensaje`, `onReintentar` | Muestra el error y permite repetir la petición. |
| SinConexion | Sin props | Avisa de que falta conexión para consultar la API. |
| Vacio | `icono`, `texto` | Explica que no hay resultados o juegos guardados. |

## Qué ocurre al guardar una reseña

1. La ficha busca la entrada con el ID del juego y se la pasa a `PanelResena`.
2. Al abrir el diálogo, `useResena` copia los valores guardados a un borrador local.
3. Al guardar, la ficha llama a `actualizar`. El proveedor actualiza la lista, y React muestra las estrellas y el comentario debajo de los chips.
4. Biblioteca lee la misma entrada. Cambiar de estado conserva la puntuación y el texto.

Más información en [Datos](datos.md), [Rutas](rutas.md), [Reseñas](resena.md) y [Estilos](css-jie.md).
