# CSS Modules de Jie · Sprint 3

La migración de Jie se integró en tres PR, agrupadas por los componentes que comparten pantalla.

| Tarea | Componentes |
| --- | --- |
| [`s3-css-navegacion` · #24](https://github.com/DAM-CITM-26/playlog/pull/24) | Cabecera, BarraPestanas, Layout y NoEncontrado. |
| [`s3-css-tarjetas` · #25](https://github.com/DAM-CITM-26/playlog/pull/25) | ListaJuegos, TarjetaJuego, Portada, Plataformas y Valoracion. |
| [`s3-css-pantallas` · #26](https://github.com/DAM-CITM-26/playlog/pull/26) | Tendencia, Catalogo y DetalleJuego y retirada de los estilos globales ya migrados. |

Cada componente de la tabla importa su fichero `Nombre.module.css` y utiliza sus clases mediante `estilos`. El panel de reseña tiene su propio módulo desde [la PR #23](https://github.com/DAM-CITM-26/playlog/pull/23). La [PR #30](https://github.com/DAM-CITM-26/playlog/pull/30) añade los estilos de las estrellas y del comentario guardado en la ficha.

`Portada` admite una clase adicional por props, para que la ficha pueda redondear su portada sin un selector global. La lista conserva dos tarjetas por fila desde móvil con `repeat(2, minmax(0, 1fr))`.

Al migrar las pantallas se retiraron `navegacion.css` y su importación. Se conservaron `HashRouter` y el registro del service worker. El `index.css` conserva variables, estilos generales y las reglas que aún utilizan los componentes de Marc. Su migración debe coordinarse antes de quitar esas reglas.

## Estilos compartidos que quedan por revisar

Chips, Cargando, ErrorCarga, Vacio y SinConexion todavía usan sus reglas globales. Biblioteca ya importa `Biblioteca.module.css`, aunque conserva dos clases fuera del módulo. La clase `stack` no tiene definición y `card-meta` sigue siendo global.

## Comprobación visual

- Anchos 320, 375 y 390 px, manteniendo dos tarjetas por fila.
- Títulos largos sin desbordar la tarjeta.
- Chips con desplazamiento horizontal, sin desplazar toda la página.
- Barra inferior visible, con espacio suficiente para el contenido y el área segura.
- Foco visible al recorrer logo, pestañas, tarjetas, buscador y botones.
- Ficha con portada redondeada y sección de Biblioteca a ancho completo.
- Panel de reseña sigue abriendo y guardando después de la migración.
- Estados vacío, carga, error y sin conexión conservan su aspecto.

Anotar fecha, dispositivo, incidencias y capturas en el [registro de pruebas en móvil](lighthouse-movil.md).
