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
