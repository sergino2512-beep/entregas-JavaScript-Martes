/*
  Ejercicio 10 - Registro de aprendices
  Objeto aprendiz, función mostrarInformacion(aprendiz) y función
  estaAprobado(aprendiz) con nota mínima de 70.
  Reto: segundo objeto usando las mismas funciones.
*/

const aprendiz = {
  nombre: "Daniel",
  edad: 22,
  programa: "ADSO",
  matriculado: true,
  notaFinal: 87
};

console.log(aprendiz.nombre);
console.log(aprendiz.edad);
console.log(aprendiz.programa);
console.log(aprendiz.matriculado);
console.log(aprendiz.notaFinal);

function mostrarInformacion(aprendiz) {
  console.log(`Nombre: ${aprendiz.nombre}`);
  console.log(`Programa: ${aprendiz.programa}`);
  console.log(`Edad: ${aprendiz.edad}`);
  console.log(`Nota final: ${aprendiz.notaFinal}`);
}

function estaAprobado(aprendiz) {
  return aprendiz.notaFinal >= 70;
}

function mostrarResultado(aprendiz) {
  mostrarInformacion(aprendiz);
  if (estaAprobado(aprendiz)) {
    console.log(`${aprendiz.nombre} aprobó la evaluación.`);
  } else {
    console.log(`${aprendiz.nombre} no aprobó la evaluación.`);
  }
  console.log("-----");
}

const aprendiz2 = {
  nombre: "Valeria",
  edad: 19,
  programa: "Contabilidad",
  matriculado: true,
  notaFinal: 64
};

const aprendiz3 = {
  nombre: "Mateo",
  edad: 21,
  programa: "ADSO",
  matriculado: false,
  notaFinal: 70
};

mostrarResultado(aprendiz);
mostrarResultado(aprendiz2);
mostrarResultado(aprendiz3);
