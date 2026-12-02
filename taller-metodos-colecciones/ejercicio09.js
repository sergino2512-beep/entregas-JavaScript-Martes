const calificaciones = [85, 60, 95, 70, 100, 45, 80];

const ordenarAscendente = (calificaciones) => [...calificaciones].sort((a, b) => a - b);

const ordenarDescendente = (calificaciones) => [...calificaciones].sort((a, b) => b - a);

console.log("Ascendente:", ordenarAscendente(calificaciones));
console.log("Descendente:", ordenarDescendente(calificaciones));
console.log("Original:", calificaciones);
