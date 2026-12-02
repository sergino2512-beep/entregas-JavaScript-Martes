const productos = [
  { nombre: "Laptop", precio: 2500000 },
  { nombre: "Mouse", precio: 50000 },
  { nombre: "Monitor", precio: 900000 },
  { nombre: "Teclado", precio: 120000 }
];

const ordenarProductosPorPrecio = (productos) => [...productos].sort((a, b) => a.precio - b.precio);

console.log("Ordenados:", ordenarProductosPorPrecio(productos));
console.log("Original:", productos);
