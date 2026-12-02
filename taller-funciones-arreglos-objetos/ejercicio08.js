/*
  Ejercicio 08 - Clasificación de números
  Arrow function esPar(numero) y clasificación en arreglos
  pares e impares usando for...of y push().
*/

const esPar = (numero) => numero % 2 === 0;

function clasificarNumeros(numeros) {
  const pares = [];
  const impares = [];

  for (const numero of numeros) {
    if (esPar(numero)) {
      pares.push(numero);
    } else {
      impares.push(numero);
    }
  }

  console.log("Original:", numeros);
  console.log("Pares:", pares);
  console.log("Impares:", impares);
}

clasificarNumeros([12, 7, 18, 3, 22, 15, 8, 11]);
clasificarNumeros([1, 2, 3, 4, 5]);
clasificarNumeros([10, 20, 30]);
