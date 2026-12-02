/*
  Ejercicio 15 - Sistema de gestión de tareas (integrador)
  mostrarTareas, contarPendientes, contarCompletadas, agregarTarea y
  completarTarea (sin modificar el arreglo original ni sus objetos,
  usando spread operator) y mostrarResponsable con destructuring.
*/

const tareas = [
  { id: 1, titulo: "Estudiar funciones", responsable: "Ana", completada: false },
  { id: 2, titulo: "Practicar arreglos", responsable: "Carlos", completada: true },
  { id: 3, titulo: "Aprender objetos", responsable: "María", completada: false }
];

const formatoTarea = ({ id, titulo, completada }) =>
  `${id}. ${titulo} - ${completada ? "Completada" : "Pendiente"}`;

function mostrarTareas(tareas) {
  console.log("===== SISTEMA DE TAREAS =====");
  for (const tarea of tareas) {
    console.log(formatoTarea(tarea));
  }
}

function contarPendientes(tareas) {
  let contador = 0;
  for (const tarea of tareas) {
    if (!tarea.completada) {
      contador++;
    }
  }
  return contador;
}

function contarCompletadas(tareas) {
  let contador = 0;
  for (const tarea of tareas) {
    if (tarea.completada) {
      contador++;
    }
  }
  return contador;
}

function agregarTarea(tareas, nuevaTarea) {
  return [...tareas, nuevaTarea];
}

function completarTarea(tareas, id) {
  const resultado = [];
  for (const tarea of tareas) {
    if (tarea.id === id) {
      resultado.push({ ...tarea, completada: true });
    } else {
      resultado.push(tarea);
    }
  }
  return resultado;
}

function mostrarResponsable(tarea) {
  const { titulo, responsable } = tarea;
  return `La tarea "${titulo}" está a cargo de ${responsable}.`;
}

function buscarTarea(tareas, id) {
  for (const tarea of tareas) {
    if (tarea.id === id) {
      return tarea;
    }
  }
  return null;
}

mostrarTareas(tareas);
console.log("");
console.log(`Total de tareas: ${tareas.length}`);
console.log(`Tareas completadas: ${contarCompletadas(tareas)}`);
console.log(`Tareas pendientes: ${contarPendientes(tareas)}`);

console.log("");
console.log("Agregando nueva tarea...");
const nuevaTarea = { id: 4, titulo: "Practicar destructuring", responsable: "Pedro", completada: false };
const tareasConNueva = agregarTarea(tareas, nuevaTarea);
console.log(formatoTarea(buscarTarea(tareasConNueva, 4)));

console.log("");
console.log("Completando tarea 1...");
const tareasActualizadas = completarTarea(tareasConNueva, 1);
console.log(formatoTarea(buscarTarea(tareasActualizadas, 1)));

console.log("");
mostrarTareas(tareasActualizadas);
console.log(`Total de tareas: ${tareasActualizadas.length}`);
console.log(`Tareas completadas: ${contarCompletadas(tareasActualizadas)}`);
console.log(`Tareas pendientes: ${contarPendientes(tareasActualizadas)}`);

console.log("");
console.log("Responsables:");
for (const tarea of tareasActualizadas) {
  console.log(mostrarResponsable(tarea));
}

console.log("");
console.log("Verificando que el original no cambió:");
mostrarTareas(tareas);
console.log(`Total original: ${tareas.length}`);
console.log(`¿Tarea 1 original sigue pendiente? ${tareas[0].completada === false}`);
