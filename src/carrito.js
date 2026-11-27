import { redondear2 } from "./dinero.js";

export class Carrito {
  #productos = new Map();
  #descuento = 0;

  agregarProducto(producto) {
    const existente = this.#productos.get(producto.id);
    if (existente) {
      existente.cantidad += producto.cantidad;
    } else {
      this.#productos.set(producto.id, { ...producto });
    }
  }

  obtenerProductos() {
    return [...this.#productos.values()].map((p) => ({ ...p }));
  }

  actualizarCantidad(id, cantidad) {
    this.#productos.get(id).cantidad = cantidad;
  }

  eliminarProducto(id) {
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
