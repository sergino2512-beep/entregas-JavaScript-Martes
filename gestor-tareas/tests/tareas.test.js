import test from "node:test";
import assert from "node:assert/strict";
import {
  agregarTarea,
  listarTareas,
  buscarTareaPorId,
  actualizarEstadoTarea,
  eliminarTarea,
  filtrarPorEstado,
  obtenerResumen,
  hayTareasPendientes,
  estanTodasCompletadas,
  ordenarTareasPorTitulo,
  obtenerTitulos
} from "../src/tareas.js";

const base = () => [
  { id: 1, titulo: "Estudiar JavaScript", estado: "pendiente" },
  { id: 2, titulo: "Configurar Node", estado: "en_progreso" },
  { id: 3, titulo: "Hacer el README", estado: "completada" }
];

test("CP-01 Crear una tarea con título válido", () => {
  const resultado = agregarTarea([], "Nueva tarea");
  assert.deepEqual(resultado, [{ id: 1, titulo: "Nueva tarea", estado: "pendiente" }]);
});

test("CP-01b El ID nuevo es único", () => {
  const resultado = agregarTarea(base(), "Otra");
  assert.equal(resultado[3].id, 4);
});

test("CP-02 Título solo con espacios lanza error", () => {
  assert.throws(() => agregarTarea([], "   "));
});

test("CP-03 Listar arreglo vacío devuelve []", () => {
  assert.deepEqual(listarTareas([]), []);
});

test("CP-04 Buscar ID inexistente devuelve null", () => {
  assert.equal(buscarTareaPorId(base(), 999), null);
});

test("CP-05 Actualizar a completada sin alterar el original", () => {
  const original = base();
  const copia = structuredClone(original);
  const resultado = actualizarEstadoTarea(original, 1, "completada");
  assert.equal(resultado[0].estado, "completada");
  assert.equal(resultado[1].estado, "en_progreso");
  assert.deepEqual(original, copia);
});

test("CP-06 Estado cancelada lanza error", () => {
  assert.throws(() => actualizarEstadoTarea(base(), 1, "cancelada"));
});

test("CP-06b Actualizar tarea inexistente lanza error", () => {
  assert.throws(() => actualizarEstadoTarea(base(), 99, "completada"));
});

test("CP-07 Eliminar una tarea por ID", () => {
  const original = base();
  const resultado = eliminarTarea(original, 2);
  assert.equal(buscarTareaPorId(resultado, 2), null);
  assert.equal(resultado.length, 2);
  assert.equal(original.length, 3);
});

test("CP-07b Eliminar ID inexistente devuelve copia sin cambios", () => {
  const original = base();
  const resultado = eliminarTarea(original, 99);
  assert.deepEqual(resultado, original);
  assert.notEqual(resultado, original);
});

test("CP-08 Filtrar por pendiente", () => {
  const resultado = filtrarPorEstado(base(), "pendiente");
  assert.equal(resultado.length, 1);
  assert.ok(resultado.every(t => t.estado === "pendiente"));
});

test("CP-08b Filtrar por estado inválido lanza error", () => {
  assert.throws(() => filtrarPorEstado(base(), "cancelada"));
});

test("CP-09 Resumen con una tarea en cada estado", () => {
  assert.deepEqual(obtenerResumen(base()), { pendiente: 1, en_progreso: 1, completada: 1 });
});

test("CP-09b Resumen de arreglo vacío incluye las tres claves", () => {
  assert.deepEqual(obtenerResumen([]), { pendiente: 0, en_progreso: 0, completada: 0 });
});

test("CP-10 Hay tareas pendientes", () => {
  assert.equal(hayTareasPendientes(base()), true);
  assert.equal(hayTareasPendientes([]), false);
});

test("CP-11 Todas completadas con arreglo vacío devuelve false", () => {
  assert.equal(estanTodasCompletadas([]), false);
});

test("CP-11b Todas completadas devuelve true cuando corresponde", () => {
  const todas = base().map(t => ({ ...t, estado: "completada" }));
  assert.equal(estanTodasCompletadas(todas), true);
  assert.equal(estanTodasCompletadas(base()), false);
});

test("CP-12 Ordenar por título sin modificar la entrada", () => {
  const original = base();
  const copia = structuredClone(original);
  const resultado = ordenarTareasPorTitulo(original);
  assert.deepEqual(obtenerTitulos(resultado), ["Configurar Node", "Estudiar JavaScript", "Hacer el README"]);
  assert.deepEqual(original, copia);
});

test("CP-13 Obtener títulos de tres tareas en orden", () => {
  assert.deepEqual(obtenerTitulos(base()), ["Estudiar JavaScript", "Configurar Node", "Hacer el README"]);
});