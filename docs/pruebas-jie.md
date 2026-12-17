# Pruebas de Jie · Sprint 3

Jie · [PR #27](https://github.com/DAM-CITM-26/playlog/pull/27) · [Archivo de pruebas](../src/utils/juegos.jie.test.js)

Las pruebas de `filtrarJuegos` se prepararon con apoyo de IA. La función recibe una lista de juegos y las opciones de plataforma y género y devuelve los que cumplen ambos filtros.

## Qué comprueban y por qué

| Caso | Resultado esperado | Por qué hace falta |
| --- | --- | --- |
| Plataforma PC y género Estrategia | Solo el juego que cumple ambas condiciones | Los dos grupos de chips deben funcionar juntos. |
| Todas las plataformas y todos los géneros | La lista completa | Quitar los filtros debe recuperar los juegos. |
| Combinación sin coincidencias | Lista vacía | La pantalla debe poder mostrar su estado vacío. |
| Lista inicial vacía | Lista vacía, sin error | El filtro debe admitir que no haya juegos. |

Los tres juegos del archivo son ejemplos fijos que permiten probar la función sin depender de la API.

## Ejecución

Vitest figura en las dependencias de desarrollo. Después de instalar las dependencias con `npm ci`, ejecutar desde la raíz del proyecto lo siguiente.

```bash
npx vitest run src/utils/juegos.jie.test.js
```

En PowerShell se puede usar `npx.cmd vitest run src/utils/juegos.jie.test.js`. Para ejecutar todas las pruebas del equipo, usar `npx vitest run`.

## Resultado del 16/12/2026

En la comprobación local con Vitest 5.1.2 pasaron los cuatro casos. La función y el fichero de prueba coinciden con la revisión [`fe14cc6`](https://github.com/DAM-CITM-26/playlog/commit/fe14cc68a25dbd8ce022212738bf0020e2b939c3) de `main`.

```text
Test Files  1 passed (1)
     Tests  4 passed (4)
```

El resultado corresponde a los filtros de Jie. Las pruebas de otras funciones y las comprobaciones de interfaz se documentan por separado.
