/*
  Ejercicio 06 - Gestión de lista de aprendices
  Recorrer el arreglo con for y for...of, agregar con push(),
  eliminar con pop(), función mostrarAprendices(lista) y total.
  Reto: mostrar cada aprendiz con su posición desde 1.
*/

const aprendices = ["Ana", "Carlos", "María", "Pedro"];

console.log("Recorrido con for:");
for (let i = 0; i < aprendices.length; i++) {
  console.log(aprendices[i]);
}

console.log("Recorrido con for...of:");
for (const aprendiz of aprendices) {
  console.log(aprendiz);
}

aprendices.push("Sofía");
aprendices.push("Julián");
console.log("Después de push():", aprendices);

aprendices.pop();
console.log("Después de pop():", aprendices);

function mostrarAprendices(lista) {
  for (let i = 0; i < lista.length; i++) {
    console.log(`${i + 1}. ${lista[i]}`);
  }
  console.log(`Total de aprendices: ${lista.length}`);
}

mostrarAprendices(aprendices);
mostrarAprendices(["Luis", "Diana"]);
mostrarAprendices([]);
