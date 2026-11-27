# Carrito de compras con TDD (VVS, Unidad 3)

[![CI](https://github.com/josemorn/carrito-tdd/actions/workflows/ci.yml/badge.svg)](https://github.com/josemorn/carrito-tdd/actions/workflows/ci.yml)

Carrito de compras en JavaScript desarrollado con **desarrollo dirigido por pruebas (TDD)**: cada comportamiento se escribió primero como una prueba que falla (RED), se implementó con el código mínimo (GREEN) y se mejoró sin cambiar el comportamiento (REFACTOR). Incluye pruebas con Vitest, cobertura con v8 e integración continua con GitHub Actions.

## Requisitos

| ID | Requisito |
|----|-----------|
| RF-01 | Agregar productos con ID, nombre, precio y cantidad positiva |
| RF-02 | Calcular subtotal y total |
| RF-03 | Descuento válido de 0 a 100 %, sin totales negativos |
| RF-04 | Actualizar cantidades y eliminar productos |
| RF-05 | Rechazar precios negativos, cantidades inválidas y descuentos fuera de rango con errores claros |

Detalle, decisiones aclaradas (A-01 a A-06) y tabla de 36 casos en `docs/`.

## Instalación y reproducción desde cero

Requiere **Node.js 22.12 o superior** (comprueba con `node -v`) y npm.

```bash
git clone https://github.com/josemorn/carrito-tdd.git
cd carrito-tdd
npm ci
npm test
npm run coverage
```

| Comando | Qué hace |
|---------|----------|
| `npm test` | Ejecuta las 36 pruebas una vez (`vitest run`) |
| `npm run test:watch` | Vuelve a ejecutar las pruebas al guardar (útil para TDD) |
| `npm run coverage` | Pruebas con cobertura; falla si algún indicador baja de 90 % |

El informe HTML de cobertura queda en `coverage/index.html`.

## Uso

```js
import { Carrito } from "./src/carrito.js";

const carrito = new Carrito();
carrito.agregarProducto({ id: "p1", nombre: "Cuaderno", precio: 2.5, cantidad: 4 });
carrito.aplicarDescuento(10);
carrito.subtotal(); // 10
carrito.total();    // 9
```

## Estructura

```
src/
  carrito.js          Clase Carrito (estado y operaciones)
  validaciones.js     Reglas de entrada de RF-05
  dinero.js           Redondeo a dos decimales
tests/
  carrito.test.js     36 pruebas Vitest (IDs CT-01 a CT-36)
docs/
  requisitos.md       Requisitos, decisiones aclaradas y convención de errores
  casos-prueba.md     Tabla de casos normales, de borde e inválidos
evidencias/           Salida de cada ejecución RED, GREEN y REFACTOR, y cobertura
.github/workflows/
  ci.yml              Integración continua (push y pull_request)
```

## Historial TDD

Cada ciclo se puede reproducir con `git checkout <hash>` y `npm test`; volver con `git checkout main`.

| Ciclo | RED | GREEN | REFACTOR | Resultado |
|-------|-----|-------|----------|-----------|
| 1. RF-01 agregar | `51bd6cd` (6 fallan) | `44fc5fe` (5 pasan, CT-05 falla) y `1b47a24` | `22e1e0a` | 6 de 6 |
| 2. RF-02 subtotal y total | `bf6e6e7` (4 fallan) | `9cb971b` (CT-18 falla) y `766ea17` | `e7877a8` | 10 de 10 |
| 3. RF-03 descuento | `c330efb` (5 fallan) | `404bdef` | `e6cb9f5` | 15 de 15 |
| 4. RF-04 actualizar y eliminar | `41307e3` (4 fallan) | `f3e6b08` | `854afba` | 19 de 19 |
| 5. RF-05 entradas inválidas | `770599f` (12 fallan) | `f1e6fca`, `157f336` | `c263196` | 35 de 35 |
| 6. RF-05 producto ausente | `8b18f5b` (1 falla) | `65c052b` | — | 36 de 36 |

## Integración continua

`.github/workflows/ci.yml` se ejecuta en cada `push` y `pull_request`, con Node 22 y 24: instala con `npm ci`, ejecuta `npm test` y `npm run coverage`, y guarda el informe de cobertura como artefacto. El resultado aparece en la pestaña **Actions** del repositorio.

## Resultado

36 pruebas, cobertura de 100 % en sentencias, ramas, funciones y líneas. La cobertura no prueba que el código sea correcto; los límites conocidos están en `docs/` y en el informe.
