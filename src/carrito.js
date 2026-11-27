import { redondear2 } from "./dinero.js";
import {
  validarCantidad,
  validarPorcentaje,
  validarPrecio,
  validarTexto,
} from "./validaciones.js";

export class Carrito {
  #productos = new Map();
  #descuento = 0;

  agregarProducto(producto) {
    validarTexto(producto.id, "El id");
    validarTexto(producto.nombre, "El nombre");
    validarPrecio(producto.precio);
    validarCantidad(producto.cantidad);
    const existente = this.#productos.get(producto.id);
    if (existente) {
      if (existente.precio !== producto.precio) {
        throw new Error(`El producto ${producto.id} ya existe con un precio distinto`);
      }
      existente.cantidad += producto.cantidad;
    } else {
      this.#productos.set(producto.id, { ...producto });
    }
  }

  obtenerProductos() {
    return [...this.#productos.values()].map((p) => ({ ...p }));
  }

  #obtener(id) {
    const producto = this.#productos.get(id);
    if (!producto) {
      throw new Error(`El producto ${id} no existe en el carrito`);
    }
    return producto;
  }

  actualizarCantidad(id, cantidad) {
    const producto = this.#obtener(id);
    validarCantidad(cantidad);
    producto.cantidad = cantidad;
  }

  eliminarProducto(id) {
    this.#obtener(id);
    this.#productos.delete(id);
  }

  subtotal() {
    const suma = [...this.#productos.values()].reduce(
      (acumulado, p) => acumulado + p.precio * p.cantidad,
      0,
    );
    return redondear2(suma);
  }

  aplicarDescuento(porcentaje) {
    validarPorcentaje(porcentaje);
    this.#descuento = porcentaje;
  }

  #montoDescuento(subtotal) {
    return (subtotal * this.#descuento) / 100;
  }

  total() {
    const subtotal = this.subtotal();
    return redondear2(subtotal - this.#montoDescuento(subtotal));
  }
}
