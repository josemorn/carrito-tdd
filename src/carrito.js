export class Carrito {
  #productos = [];

  agregarProducto(producto) {
    const existente = this.#productos.find((p) => p.id === producto.id);
    if (existente) {
      existente.cantidad += producto.cantidad;
    } else {
      this.#productos.push({ ...producto });
    }
  }

  obtenerProductos() {
    return this.#productos.map((p) => ({ ...p }));
  }
}
