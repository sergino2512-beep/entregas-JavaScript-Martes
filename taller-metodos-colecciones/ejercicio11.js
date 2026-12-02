const empleados = [
  { nombre: "Ana", salario: 1800000 },
  { nombre: "Carlos", salario: 3200000 },
  { nombre: "Laura", salario: 2500000 },
  { nombre: "Pedro", salario: 4000000 }
];

const aumentarSalarios = (empleados) =>
  empleados
    .filter((empleado) => empleado.salario < 3000000)
    .map(({ nombre, salario }) => ({
      nombre,
      salarioOriginal: salario,
      salarioNuevo: Math.round(salario * 1.08)
    }));

console.log("Salarios aumentados:", aumentarSalarios(empleados));
console.log("Datos originales:", empleados);
