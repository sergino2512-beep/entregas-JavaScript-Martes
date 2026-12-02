const carrito = [
  { producto: "Mouse", precio: 50000, cantidad: 2 },
  { producto: "Teclado", precio: 120000, cantidad: 1 },
  { producto: "Monitor", precio: 800000, cantidad: 1 }
];

const calcularTotalFactura = (carrito) =>
  carrito.reduce((total, articulo) => total + articulo.precio * articulo.cantidad, 0);

const total = calcularTotalFactura(carrito);

console.log("Total:", total);
console.log(`Total factura: $${total.toLocaleString("es-CO")}`);
