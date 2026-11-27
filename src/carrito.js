import { redondear2 } from "./dinero.js";

export class Carrito {
  #productos = new Map();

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

  subtotal() {
    let suma = 0;
    for (const p of this.#productos.values()) {
      suma += p.precio * p.cantidad;
    }
    return redondear2(suma);
  }

  total() {
    return this.subtotal();
  }
}
