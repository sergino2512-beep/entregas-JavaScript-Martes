/*
  Ejercicio 03 - Clasificación de calificaciones
  Expresión de función evaluarNota que retorna "Aprobado" si la nota
  es mayor o igual a 70, "Reprobado" si es menor y valida que la nota
  esté entre 0 y 100.
*/

const evaluarNota = function (nota) {
  if (nota < 0 || nota > 100) {
    return "Nota inválida";
  }
  if (nota >= 70) {
    return "Aprobado";
  }
  return "Reprobado";
};

const notas = [85, 45, 110, 70, 69];

for (const nota of notas) {
  console.log(`Nota: ${nota} - Estado: ${evaluarNota(nota)}`);
}
