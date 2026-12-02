/*
  Ejercicio 05 - Calculadora de salario
  Constante global PORCENTAJE_DEDUCCION = 0.08 y función calcularSalarioNeto
  que recibe el salario bruto y retorna el salario neto.
  Reto: segunda función que recibe el porcentaje como parámetro.
*/

const PORCENTAJE_DEDUCCION = 0.08;

function calcularSalarioNeto(salarioBruto) {
  const deduccion = salarioBruto * PORCENTAJE_DEDUCCION;
  return salarioBruto - deduccion;
}

function calcularSalarioNetoConPorcentaje(salarioBruto, porcentaje) {
  const deduccion = salarioBruto * porcentaje;
  return salarioBruto - deduccion;
}

const salarios = [1500000, 2800000, 4200000];

for (const salario of salarios) {
  const neto = calcularSalarioNeto(salario);
  console.log(`Salario bruto: $${salario}`);
  console.log(`Deducción: $${salario - neto}`);
  console.log(`Salario neto: $${neto}`);
  console.log("-----");
}

console.log("Reto adicional (porcentaje como parámetro):");
console.log(`Bruto $2000000 con 10%: $${calcularSalarioNetoConPorcentaje(2000000, 0.10)}`);
console.log(`Bruto $3000000 con 5%: $${calcularSalarioNetoConPorcentaje(3000000, 0.05)}`);
console.log(`Bruto $1000000 con 12%: $${calcularSalarioNetoConPorcentaje(1000000, 0.12)}`);
