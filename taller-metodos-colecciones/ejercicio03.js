const notas = [45, 80, 55, 90, 65, 30, 100];

const obtenerNotasAprobadas = (notas) => notas.filter((nota) => nota >= 60);

console.log("Notas:", notas);
console.log("Notas aprobadas:", obtenerNotasAprobadas(notas));
