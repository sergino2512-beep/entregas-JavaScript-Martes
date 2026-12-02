/*
  Ejercicio 12 - Sistema de calificaciones
  calcularPromedio, obtenerAprobados (nota >= 70) y
  obtenerMejorAprendiz. Reto: reporte de aprobados y reprobados.
*/

const aprendices = [
  { nombre: "Laura", nota: 85 },
  { nombre: "Andrés", nota: 62 },
  { nombre: "Camila", nota: 95 },
  { nombre: "Sergio", nota: 48 },
  { nombre: "Valentina", nota: 78 }
];

function calcularPromedio(aprendices) {
  let suma = 0;
  for (const aprendiz of aprendices) {
    suma += aprendiz.nota;
  }
  return suma / aprendices.length;
}

function obtenerAprobados(aprendices) {
  const aprobados = [];
  for (const aprendiz of aprendices) {
    if (aprendiz.nota >= 70) {
      aprobados.push(aprendiz);
    }
  }
  return aprobados;
}

function obtenerMejorAprendiz(aprendices) {
  let mejor = aprendices[0];
  for (const aprendiz of aprendices) {
    if (aprendiz.nota > mejor.nota) {
      mejor = aprendiz;
    }
  }
  return mejor;
}

function generarReporte(aprendices) {
  const aprobados = obtenerAprobados(aprendices);
  const reprobados = aprendices.length - aprobados.length;
  console.log(`Aprobaron: ${aprobados.length}`);
  console.log(`Reprobaron: ${reprobados}`);
}

console.log(`Promedio general: ${calcularPromedio(aprendices)}`);
console.log("Aprobados:", obtenerAprobados(aprendices));
console.log("Mejor aprendiz:", obtenerMejorAprendiz(aprendices));
generarReporte(aprendices);

const grupo2 = [
  { nombre: "Tomás", nota: 70 },
  { nombre: "Isabela", nota: 69 },
  { nombre: "Samuel", nota: 100 }
];

console.log(`Promedio general: ${calcularPromedio(grupo2).toFixed(2)}`);
console.log("Aprobados:", obtenerAprobados(grupo2));
console.log("Mejor aprendiz:", obtenerMejorAprendiz(grupo2));
generarReporte(grupo2);
