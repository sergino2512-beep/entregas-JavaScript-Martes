/*
  Ejercicio 07 - Suma de precios de productos
  Función calcularTotal(precios) con for...of y acumulador,
  y función para calcular el promedio. Sin usar reduce().
*/

const precios = [15000, 25000, 30000, 12000, 18000];

function calcularTotal(precios) {
  let total = 0;
  for (const precio of precios) {
    total += precio;
  }
  return total;
}

function calcularPromedio(precios) {
  if (precios.length === 0) {
    return 0;
  }
  return calcularTotal(precios) / precios.length;
}

console.log(`Total de productos: $${calcularTotal(precios)}`);
console.log(`Precio promedio: $${calcularPromedio(precios)}`);

const otrosPrecios = [10000, 20000, 30000];
console.log(`Total de productos: $${calcularTotal(otrosPrecios)}`);
console.log(`Precio promedio: $${calcularPromedio(otrosPrecios)}`);

console.log(`Total de productos: $${calcularTotal([])}`);
console.log(`Precio promedio: $${calcularPromedio([])}`);
