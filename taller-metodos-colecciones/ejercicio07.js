const estudiantes = [
  { nombre: "Ana", nota: 85 },
  { nombre: "Luis", nota: 70 },
  { nombre: "Pedro", nota: 55 },
  { nombre: "Sofía", nota: 95 }
];

const todosAprobaron = (estudiantes) => estudiantes.every((estudiante) => estudiante.nota >= 60);

console.log("¿Todos aprobaron?", todosAprobaron(estudiantes));

const estudiantesActualizados = estudiantes.map((estudiante) =>
  estudiante.nombre === "Pedro" ? { ...estudiante, nota: 65 } : estudiante
);

console.log("Nota de Pedro modificada a 65");
console.log("¿Todos aprobaron?", todosAprobaron(estudiantesActualizados));
