/*
  Ejercicio 13 - Desestructuración de objetos
  Extraer nombre, cargo y salario con destructuring, función
  mostrarEmpleado que desestructura dentro y retorna un mensaje.
  Reto: destructuring directamente en los parámetros.
*/

const empleado = {
  nombre: "Carlos Pérez",
  cargo: "Desarrollador",
  salario: 3500000,
  ciudad: "Bogotá",
  activo: true
};

const { nombre, cargo, salario } = empleado;
console.log(`Nombre: ${nombre} - Cargo: ${cargo} - Salario: $${salario}`);

function mostrarEmpleado(empleado) {
  const { nombre, cargo, salario, ciudad } = empleado;
  return `${nombre} trabaja como ${cargo} en ${ciudad} con un salario de $${salario}.`;
}

const mostrarEmpleadoParametros = ({ nombre, cargo, activo }) =>
  `${nombre} - ${cargo} - ${activo ? "Activo" : "Inactivo"}`;

const empleado2 = {
  nombre: "Laura Gómez",
  cargo: "Diseñadora UX",
  salario: 3200000,
  ciudad: "Medellín",
  activo: false
};

const empleado3 = {
  nombre: "Felipe Rodríguez",
  cargo: "Analista de datos",
  salario: 4000000,
  ciudad: "Cali",
  activo: true
};

console.log(mostrarEmpleado(empleado));
console.log(mostrarEmpleado(empleado2));
console.log(mostrarEmpleado(empleado3));

console.log(mostrarEmpleadoParametros(empleado));
console.log(mostrarEmpleadoParametros(empleado2));
console.log(mostrarEmpleadoParametros(empleado3));
