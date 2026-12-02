/*
  Ejercicio 11 - Catálogo de productos
  mostrarProductos, calcularValorInventario (precio × stock) y
  buscarProducto que retorna el objeto o null.
  Sin usar find(), map() ni reduce().
*/

const productos = [
  { nombre: "Laptop", precio: 2500000, stock: 5 },
  { nombre: "Mouse", precio: 45000, stock: 20 },
  { nombre: "Teclado", precio: 120000, stock: 10 },
  { nombre: "Monitor", precio: 850000, stock: 3 }
];

function mostrarProductos(productos) {
  for (const producto of productos) {
    console.log(`${producto.nombre} - Precio: $${producto.precio} - Stock: ${producto.stock}`);
  }
}

function calcularValorInventario(productos) {
  let total = 0;
  for (const producto of productos) {
    total += producto.precio * producto.stock;
  }
  return total;
}

function buscarProducto(productos, nombreBuscado) {
  for (const producto of productos) {
    if (producto.nombre.toLowerCase() === nombreBuscado.toLowerCase()) {
      return producto;
    }
  }
  return null;
}

mostrarProductos(productos);
console.log(`Valor total del inventario: $${calcularValorInventario(productos)}`);

console.log(buscarProducto(productos, "Mouse"));
console.log(buscarProducto(productos, "monitor"));
console.log(buscarProducto(productos, "Impresora"));
