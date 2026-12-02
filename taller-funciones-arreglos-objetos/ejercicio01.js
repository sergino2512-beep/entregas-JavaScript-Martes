/*
  Ejercicio 01 - Presentación de aprendices
  Función presentarAprendiz que recibe nombre, edad y programa,
  construye un mensaje con template strings y lo retorna.
*/

function presentarAprendiz(nombre, edad, programa) {
  return `Hola, soy ${nombre}, tengo ${edad} años y estudio ${programa}.`;
}

console.log(presentarAprendiz("Laura", 20, "Análisis y Desarrollo de Software"));
console.log(presentarAprendiz("Andrés", 19, "Gestión Empresarial"));
console.log(presentarAprendiz("Camila", 22, "Diseño Gráfico"));
