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
