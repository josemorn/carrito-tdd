# Requisitos del carrito de compras

| ID | Requisito |
|----|-----------|
| RF-01 | Agregar productos con ID, nombre, precio y cantidad positiva |
| RF-02 | Calcular subtotal y total |
| RF-03 | Descuento válido de 0 a 100 %, sin totales negativos |
| RF-04 | Actualizar cantidades y eliminar productos |
| RF-05 | Rechazar precios negativos, cantidades inválidas y descuentos fuera de rango con errores claros |

## API prevista

```js
const carrito = new Carrito();
carrito.agregarProducto({ id, nombre, precio, cantidad });
carrito.actualizarCantidad(id, cantidad);
carrito.eliminarProducto(id);
carrito.aplicarDescuento(porcentaje);
carrito.obtenerProductos();   // copia de la lista
carrito.subtotal();
carrito.total();
```

## Decisiones aclaradas al escribir las pruebas

Los requisitos no definen estos puntos. Se resolvieron al redactar el caso de prueba correspondiente y se dejan explícitos para no ajustar el requisito al código:

| ID | Punto ambiguo | Decisión | Caso |
|----|---------------|----------|------|
| A-01 | ¿Precio 0 es válido? RF-05 solo rechaza precios negativos | Sí, se acepta | CT-04 |
| A-02 | ¿«Cantidad positiva» admite decimales como 1.5? | No: solo enteros mayores que 0 | CT-12 |
| A-03 | ¿Qué pasa al agregar un ID que ya existe? | Se suman las cantidades; si el precio difiere, se rechaza | CT-05, CT-07 |
| A-04 | ¿Los descuentos se acumulan? | No: el último reemplaza al anterior | CT-24 |
| A-05 | ¿Actualizar una cantidad a 0 elimina el producto? | No: es un error; para quitar se usa `eliminarProducto` | CT-34 |
| A-06 | ¿Qué ocurre al actualizar o eliminar un ID inexistente? | Error con mensaje claro | CT-32, CT-33 |

## Convención de errores (RF-05)

| Situación | Error |
|-----------|-------|
| Tipo incorrecto (texto, `NaN`, `Infinity`, texto vacío) | `TypeError` |
| Valor fuera de rango (precio negativo, cantidad <= 0 o no entera, descuento fuera de 0 a 100) | `RangeError` |
| ID inexistente o precio en conflicto | `Error` con mensaje descriptivo |
