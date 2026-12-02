const productos = [
  { id: 1, nombre: "Laptop", precio: 2500000, stock: 5 },
  { id: 2, nombre: "Mouse", precio: 50000, stock: 0 },
  { id: 3, nombre: "Teclado", precio: 120000, stock: 8 },
  { id: 4, nombre: "Monitor", precio: 900000, stock: 3 },
  { id: 5, nombre: "Audífonos", precio: 150000, stock: 0 }
];

const obtenerDisponibles = (productos) => productos.filter((producto) => producto.stock > 0);

const aplicarIVA = (productos) =>
  productos.map((producto) => ({ ...producto, precioConIVA: Math.round(producto.precio * 1.19) }));

const buscarProducto = (productos, id) =>
  productos.find((producto) => producto.id === id) ?? "Producto no encontrado";

const hayAgotados = (productos) => productos.some((producto) => producto.stock === 0);

const todosTienenPrecio = (productos) => productos.every((producto) => producto.precio > 0);

const calcularValorInventario = (productos) =>
  productos.reduce((total, producto) => total + producto.precio * producto.stock, 0);

const ordenarPorPrecio = (productos) => [...productos].sort((a, b) => a.precio - b.precio);

console.log("Disponibles:", obtenerDisponibles(productos));
console.log("Con IVA:", aplicarIVA(productos));
console.log("Buscar id 3:", buscarProducto(productos, 3));
console.log("Buscar id 10:", buscarProducto(productos, 10));
console.log("¿Hay agotados?", hayAgotados(productos));
console.log("¿Todos tienen precio?", todosTienenPrecio(productos));
console.log(`Valor del inventario: $${calcularValorInventario(productos).toLocaleString("es-CO")}`);
console.log("Ordenados por precio:", ordenarPorPrecio(productos));
console.log("Original:", productos);
