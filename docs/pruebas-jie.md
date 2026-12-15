# Pruebas de Jie · Sprint 3

Responsable de revisar, explicar e integrar esta tarea: Jie.
Archivo: `src/utils/juegos.jie.test.js`.
Preparado con apoyo de IA; el registro del sprint debe recoger el uso real y las correcciones realizadas.

## Qué comprueban y por qué

| Caso | Resultado esperado | Por qué hace falta |
| --- | --- | --- |
| Plataforma PC y género Estrategia | Solo el juego que cumple ambas condiciones | Los dos grupos de chips deben funcionar juntos. |
| Todas las plataformas y todos los géneros | La lista completa | Quitar los filtros debe recuperar los juegos. |
| Combinación sin coincidencias | Lista vacía | La pantalla debe poder mostrar su estado vacío. |
| Lista inicial vacía | Lista vacía, sin error | El filtro debe admitir que no haya juegos. |

Son pruebas de una función pura: los tres juegos del archivo son datos de prueba, no sustituyen los datos de la API en la aplicación.

## Dependencia de la tarea de Marc

Esta tarea presupone que Marc ya ha integrado la instalación de Vitest en `main`.
No vuelve a cambiar `package.json` ni `package-lock.json`: así no pisa su configuración.
Si todavía no está integrado, se puede preparar el archivo, pero su PR debe indicar esa dependencia y esperar a la instalación para ejecutar la prueba.

Con Vitest instalado en el proyecto:

```bash
npx vitest run src/utils/juegos.jie.test.js
npm run lint
npm run build
```

`vitest run` ejecuta la prueba una vez; no queda esperando cambios.
Con el script `test` que acordéis en el equipo también se puede ejecutar `npm run test -- --run` si el script es `vitest`.

## Evidencia para el capítulo del sprint

- Fecha de ejecución local: pendiente.
- Commit probado: pendiente.
- Enlace a la PR de Jie: pendiente.
- Captura o salida de Vitest en el ordenador del equipo: pendiente.
- Revisión de Marc: pendiente.

La referencia de Playlog pide al menos tres pruebas unitarias en total y la guía pide al menos una por persona. Estos cuatro casos cubren la aportación de Jie; Marc también debe aportar y explicar su prueba propia.
