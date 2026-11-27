export class Carrito {
  #productos = [];

  agregarProducto(producto) {
    this.#productos.push({ ...producto });
  }

  obtenerProductos() {
    return this.#productos.map((p) => ({ ...p }));
  }
}
