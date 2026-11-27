# Tabla de casos de prueba

Cada requisito se convierte en casos **normales**, **de borde** e **inválidos**. El ID del caso aparece en el nombre de la prueba Vitest (`tests/carrito.test.js`). La columna *Ciclo* indica en qué ciclo TDD se escribió: C1 a C4 siguen los requisitos RF-01 a RF-04; C5 agrupa los casos negativos de RF-05; C5b son los casos negativos añadidos tras analizar la cobertura; C6 cubre un caso hallado al explorar con la cobertura ya en 100 %.

| ID | Requisito | Tipo | Entrada | Resultado esperado | Ciclo |
|----|-----------|------|---------|--------------------|-------|
| CT-01 | RF-01 | Normal | Agregar {id:"p1", nombre:"Cuaderno", precio:2.5, cantidad:4} | La lista contiene 1 producto igual al ingresado | C1 |
| CT-02 | RF-01 | Normal | Agregar dos productos con ids distintos | La lista contiene 2 productos | C1 |
| CT-03 | RF-01 | Borde | Cantidad 1 (mínima válida) | Se acepta | C1 |
| CT-04 | RF-01 | Borde | Precio 0 (supuesto A-01) | Se acepta | C1 |
| CT-05 | RF-01 | Normal | Mismo id dos veces (cantidad 2 y luego 3) | Un solo producto con cantidad 5 (A-03) | C1 |
| CT-06 | RF-01 | Normal | Modificar el arreglo devuelto por obtenerProductos() | El carrito no cambia (copia defensiva) | C1 |
| CT-07 | RF-05 | Inválido | Mismo id con precio distinto | Error claro de conflicto | C5 |
| CT-08 | RF-05 | Inválido | Precio -1 | RangeError | C5 |
| CT-09 | RF-05 | Inválido | Precio "10" (texto) | TypeError | C5b |
| CT-10 | RF-05 | Inválido | Cantidad 0 | RangeError | C5 |
| CT-11 | RF-05 | Inválido | Cantidad -2 | RangeError | C5 |
| CT-12 | RF-05 | Inválido | Cantidad 1.5 (A-02) | RangeError | C5 |
| CT-13 | RF-05 | Inválido | Cantidad "2" (texto) | TypeError | C5b |
| CT-14 | RF-05 | Inválido | Nombre vacío | TypeError | C5 |
| CT-15 | RF-05 | Inválido | Id vacío | TypeError | C5 |
| CT-16 | RF-02 | Borde | subtotal() con carrito vacío | 0 | C2 |
| CT-17 | RF-02 | Normal | 10 x 2 y 5 x 3 | subtotal 35 | C2 |
| CT-18 | RF-02 | Borde | 0.1 x 3 | subtotal 0.3 (sin error de coma flotante) | C2 |
| CT-19 | RF-02 | Normal | total() sin descuento | Igual al subtotal | C2 |
| CT-20 | RF-03 | Normal | 10 % sobre subtotal 100 | total 90 | C3 |
| CT-21 | RF-03 | Borde | Descuento 0 | total igual al subtotal | C3 |
| CT-22 | RF-03 | Borde | Descuento 100 | total 0, nunca negativo | C3 |
| CT-23 | RF-03 | Normal | 19.99 x 3 con 15 % | total 50.97 | C3 |
| CT-24 | RF-03 | Normal | Aplicar un segundo descuento | Reemplaza al primero (A-04) | C3 |
| CT-25 | RF-05 | Inválido | Descuento -1 | RangeError | C5 |
| CT-26 | RF-05 | Inválido | Descuento 100.01 | RangeError | C5 |
| CT-27 | RF-05 | Inválido | Descuento NaN | TypeError | C5b |
| CT-28 | RF-04 | Normal | actualizarCantidad("p1", 7) | El subtotal usa la nueva cantidad | C4 |
| CT-29 | RF-04 | Normal | eliminarProducto("p1") | El producto ya no está | C4 |
| CT-30 | RF-04 | Borde | Eliminar el único producto | Carrito vacío, subtotal 0 | C4 |
| CT-31 | RF-04 | Normal | Actualizar cantidad con descuento activo | total refleja el descuento | C4 |
| CT-32 | RF-05 | Inválido | Actualizar un id inexistente | Error "no existe" | C5 |
| CT-33 | RF-05 | Inválido | Eliminar un id inexistente | Error "no existe" | C5 |
| CT-34 | RF-05 | Inválido | Actualizar a cantidad 0 (A-05) | RangeError | C5 |
| CT-35 | RF-05 | Inválido | Actualizar a cantidad "3" (texto) | TypeError | C5b |
| CT-36 | RF-05 | Inválido | Agregar un producto indefinido | TypeError con mensaje claro | C6 |

## Resumen

| Tipo | Casos |
|------|-------|
| Normal | 12 |
| Borde | 7 |
| Inválido | 17 |
| **Total** | **36** |
