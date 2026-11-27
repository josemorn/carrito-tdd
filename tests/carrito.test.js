import { describe, test, expect } from "vitest";
import { Carrito } from "../src/carrito.js";

const cuaderno = { id: "p1", nombre: "Cuaderno", precio: 2.5, cantidad: 4 };
const lapiz = { id: "p2", nombre: "Lápiz", precio: 0.5, cantidad: 10 };

describe("RF-01 Agregar productos", () => {
  test("CT-01 agrega un producto válido", () => {
    const carrito = new Carrito();
    carrito.agregarProducto(cuaderno);
    expect(carrito.obtenerProductos()).toEqual([cuaderno]);
  });

  test("CT-02 agrega dos productos con ids distintos", () => {
    const carrito = new Carrito();
    carrito.agregarProducto(cuaderno);
    carrito.agregarProducto(lapiz);
    expect(carrito.obtenerProductos()).toHaveLength(2);
  });

  test("CT-03 acepta cantidad 1 (mínima válida)", () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ ...cuaderno, cantidad: 1 });
    expect(carrito.obtenerProductos()[0].cantidad).toBe(1);
  });

  test("CT-04 acepta precio 0 (supuesto A-01)", () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ ...cuaderno, precio: 0 });
    expect(carrito.obtenerProductos()[0].precio).toBe(0);
  });

  test("CT-05 el mismo id suma las cantidades (A-03)", () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ ...cuaderno, cantidad: 2 });
    carrito.agregarProducto({ ...cuaderno, cantidad: 3 });
    const productos = carrito.obtenerProductos();
    expect(productos).toHaveLength(1);
    expect(productos[0].cantidad).toBe(5);
  });

  test("CT-06 modificar la lista devuelta no altera el carrito", () => {
    const carrito = new Carrito();
    carrito.agregarProducto(cuaderno);
    const lista = carrito.obtenerProductos();
    lista[0].cantidad = 999;
    lista.push(lapiz);
    expect(carrito.obtenerProductos()).toEqual([cuaderno]);
  });
});

describe("RF-02 Subtotal y total", () => {
  test("CT-16 subtotal de un carrito vacío es 0", () => {
    expect(new Carrito().subtotal()).toBe(0);
  });

  test("CT-17 subtotal suma precio x cantidad de cada producto", () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: "a", nombre: "A", precio: 10, cantidad: 2 });
    carrito.agregarProducto({ id: "b", nombre: "B", precio: 5, cantidad: 3 });
    expect(carrito.subtotal()).toBe(35);
  });

  test("CT-18 subtotal sin error de coma flotante (0.1 x 3 = 0.3)", () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: "a", nombre: "A", precio: 0.1, cantidad: 3 });
    expect(carrito.subtotal()).toBe(0.3);
  });

  test("CT-19 total sin descuento es igual al subtotal", () => {
    const carrito = new Carrito();
    carrito.agregarProducto(cuaderno);
    carrito.agregarProducto(lapiz);
    expect(carrito.total()).toBe(carrito.subtotal());
  });
});

describe("RF-03 Descuento de 0 a 100 %", () => {
  const carritoCon = (precio, cantidad) => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: "x", nombre: "X", precio, cantidad });
    return carrito;
  };

  test("CT-20 10 % sobre un subtotal de 100 da total 90", () => {
    const carrito = carritoCon(100, 1);
    carrito.aplicarDescuento(10);
    expect(carrito.total()).toBe(90);
  });

  test("CT-21 descuento 0 deja el total igual al subtotal", () => {
    const carrito = carritoCon(50, 2);
    carrito.aplicarDescuento(0);
    expect(carrito.total()).toBe(100);
  });

  test("CT-22 descuento 100 da total 0, nunca negativo", () => {
    const carrito = carritoCon(100, 1);
    carrito.aplicarDescuento(100);
    expect(carrito.total()).toBe(0);
  });

  test("CT-23 19.99 x 3 con 15 % da 50.97", () => {
    const carrito = carritoCon(19.99, 3);
    carrito.aplicarDescuento(15);
    expect(carrito.total()).toBe(50.97);
  });

  test("CT-24 un segundo descuento reemplaza al primero (A-04)", () => {
    const carrito = carritoCon(100, 1);
    carrito.aplicarDescuento(50);
    carrito.aplicarDescuento(10);
    expect(carrito.total()).toBe(90);
  });
});

describe("RF-04 Actualizar cantidades y eliminar productos", () => {
  test("CT-28 actualizar la cantidad cambia el subtotal", () => {
    const carrito = new Carrito();
    carrito.agregarProducto(cuaderno);
    carrito.actualizarCantidad("p1", 7);
    expect(carrito.subtotal()).toBe(17.5);
  });

  test("CT-29 eliminar un producto lo quita del carrito", () => {
    const carrito = new Carrito();
    carrito.agregarProducto(cuaderno);
    carrito.agregarProducto(lapiz);
    carrito.eliminarProducto("p1");
    expect(carrito.obtenerProductos()).toEqual([lapiz]);
  });

  test("CT-30 eliminar el único producto deja el carrito vacío", () => {
    const carrito = new Carrito();
    carrito.agregarProducto(cuaderno);
    carrito.eliminarProducto("p1");
    expect(carrito.obtenerProductos()).toEqual([]);
    expect(carrito.subtotal()).toBe(0);
  });

  test("CT-31 el total refleja el descuento activo tras actualizar", () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: "x", nombre: "X", precio: 10, cantidad: 1 });
    carrito.aplicarDescuento(10);
    carrito.actualizarCantidad("x", 10);
    expect(carrito.total()).toBe(90);
  });
});

function esperarError(fn, Tipo, patron) {
  expect(fn).toThrow(Tipo);
  expect(fn).toThrow(patron);
}

describe("RF-05 Entradas inválidas con errores claros", () => {
  const conCuaderno = () => {
    const carrito = new Carrito();
    carrito.agregarProducto(cuaderno);
    return carrito;
  };

  test("CT-07 mismo id con precio distinto lanza Error de conflicto", () => {
    esperarError(() => conCuaderno().agregarProducto({ ...cuaderno, precio: 9 }), Error, /precio distinto/);
  });

  test("CT-08 precio negativo lanza RangeError", () => {
    esperarError(() => new Carrito().agregarProducto({ ...cuaderno, precio: -1 }), RangeError, /precio no puede ser negativo/);
  });

  test("CT-10 cantidad 0 lanza RangeError", () => {
    esperarError(() => new Carrito().agregarProducto({ ...cuaderno, cantidad: 0 }), RangeError, /entero mayor que cero/);
  });

  test("CT-11 cantidad negativa lanza RangeError", () => {
    esperarError(() => new Carrito().agregarProducto({ ...cuaderno, cantidad: -2 }), RangeError, /entero mayor que cero/);
  });

  test("CT-12 cantidad decimal lanza RangeError (A-02)", () => {
    esperarError(() => new Carrito().agregarProducto({ ...cuaderno, cantidad: 1.5 }), RangeError, /entero mayor que cero/);
  });

  test("CT-14 nombre vacío lanza TypeError", () => {
    esperarError(() => new Carrito().agregarProducto({ ...cuaderno, nombre: "  " }), TypeError, /nombre/);
  });

  test("CT-15 id vacío lanza TypeError", () => {
    esperarError(() => new Carrito().agregarProducto({ ...cuaderno, id: "" }), TypeError, /id/);
  });

  test("CT-25 descuento negativo lanza RangeError", () => {
    esperarError(() => new Carrito().aplicarDescuento(-1), RangeError, /entre 0 y 100/);
  });

  test("CT-26 descuento sobre 100 lanza RangeError", () => {
    esperarError(() => new Carrito().aplicarDescuento(100.01), RangeError, /entre 0 y 100/);
  });

  test("CT-32 actualizar un id inexistente lanza Error claro", () => {
    esperarError(() => new Carrito().actualizarCantidad("zzz", 2), Error, /no existe/);
  });

  test("CT-33 eliminar un id inexistente lanza Error claro", () => {
    esperarError(() => new Carrito().eliminarProducto("zzz"), Error, /no existe/);
  });

  test("CT-34 actualizar a cantidad 0 lanza RangeError (A-05)", () => {
    esperarError(() => conCuaderno().actualizarCantidad("p1", 0), RangeError, /entero mayor que cero/);
  });
});

describe("RF-05 Tipos inválidos (casos añadidos tras analizar la cobertura)", () => {
  test("CT-09 precio como texto lanza TypeError", () => {
    esperarError(() => new Carrito().agregarProducto({ ...cuaderno, precio: "10" }), TypeError, /precio debe ser un número finito/);
  });

  test("CT-13 cantidad como texto lanza TypeError", () => {
    esperarError(() => new Carrito().agregarProducto({ ...cuaderno, cantidad: "2" }), TypeError, /cantidad debe ser un número finito/);
  });

  test("CT-27 descuento NaN lanza TypeError", () => {
    esperarError(() => new Carrito().aplicarDescuento(NaN), TypeError, /descuento debe ser un número finito/);
  });

  test("CT-35 actualizar a cantidad texto lanza TypeError", () => {
    const carrito = new Carrito();
    carrito.agregarProducto(cuaderno);
    esperarError(() => carrito.actualizarCantidad("p1", "3"), TypeError, /cantidad debe ser un número finito/);
  });
});

describe("RF-05 Producto ausente (hallado al explorar con cobertura al 100 %)", () => {
  test("CT-36 agregar un producto indefinido lanza TypeError claro", () => {
    esperarError(() => new Carrito().agregarProducto(undefined), TypeError, /producto debe ser un objeto/);
  });
});
