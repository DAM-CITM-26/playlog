# CSS Modules de Jie · Sprint 3

La migración se divide en tres PR para poder revisar y probar cada grupo.

| Tarea | Componentes |
| --- | --- |
| `s3-css-navegacion` | Cabecera, BarraPestanas, Layout y NoEncontrado. |
| `s3-css-tarjetas` | ListaJuegos, TarjetaJuego, Portada, Plataformas y Valoracion. |
| `s3-css-pantallas` | Tendencia, Catalogo y DetalleJuego; retirada de los estilos globales ya migrados. |

Cada componente importa su fichero `Nombre.module.css` y utiliza sus clases mediante `estilos`. El panel nuevo de reseña ya tiene su propio módulo desde `s3-resena`.

`Portada` admite una clase adicional por props, para que la ficha pueda redondear su portada sin un selector global. La lista conserva dos tarjetas por fila desde móvil con `repeat(2, minmax(0, 1fr))`.

En la última tarea se elimina `navegacion.css` y su import, manteniendo el `HashRouter` y el registro de service worker añadidos anteriormente. El `index.css` conserva variables, estilos generales y las reglas que aún utilizan los componentes de Marc. Su migración debe coordinarse antes de quitar esas reglas.

## Pendiente de la parte de Marc

Chips, Cargando, ErrorCarga, Vacio y SinConexion todavía usan sus reglas globales. Biblioteca ya importa `Biblioteca.module.css`, pero debe completar su estilo propio: la clase `stack` no tiene definición y `card-meta` sigue siendo global.

La migración de Jie no significa que todos los componentes de la app hayan terminado su migración.

## Comprobación visual

- [ ] Anchos 320, 375 y 390 px, manteniendo dos tarjetas por fila.
- [ ] Títulos largos sin desbordar la tarjeta.
- [ ] Chips con desplazamiento horizontal, sin desplazar toda la página.
- [ ] Barra inferior visible, con espacio suficiente para el contenido y el área segura.
- [ ] Foco visible al recorrer logo, pestañas, tarjetas, buscador y botones.
- [ ] Ficha con portada redondeada y sección de Biblioteca a ancho completo.
- [ ] Panel de reseña sigue abriendo y guardando después de la migración.
- [ ] Estados vacío, carga, error y sin conexión conservan su aspecto.

Fecha, resultados reales y enlaces a PR: pendientes de completar por el equipo.
