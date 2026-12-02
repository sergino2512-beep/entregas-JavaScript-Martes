/*
  Ejercicio 02 - Calculadora de descuentos
  Función declarativa calcularDescuento que recibe precio y porcentaje,
  calcula el descuento y retorna el precio final.
  Reto: validar que el porcentaje esté entre 0 y 100.
*/

function calcularDescuento(precio, porcentajeDescuento) {
  if (porcentajeDescuento < 0 || porcentajeDescuento > 100) {
    return "Porcentaje inválido";
  }
  const descuento = precio * porcentajeDescuento / 100;
  return precio - descuento;
}

const resultado1 = calcularDescuento(100000, 10);
const resultado2 = calcularDescuento(250000, 20);
const resultado3 = calcularDescuento(80000, 5);
const resultado4 = calcularDescuento(50000, 120);

console.log(`Precio: $100000 - Descuento: 10% - Resultado: $${resultado1}`);
console.log(`Precio: $250000 - Descuento: 20% - Resultado: $${resultado2}`);
console.log(`Precio: $80000 - Descuento: 5% - Resultado: $${resultado3}`);
console.log(`Precio: $50000 - Descuento: 120% - Resultado: ${resultado4}`);
