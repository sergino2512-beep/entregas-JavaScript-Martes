import { gastos } from "./src/datos.js";
import {
    validarGastos,
    calcularTotal,
    calcularPromedio,
    obtenerGastoMayor,
    obtenerGastoMenor,
    filtrarPorCategoria,
    calcularTotalesPorCategoria,
    obtenerCategoriaMasCostosa,
    buscarGastoPorId
} from "./src/analizador.js";

const formatear = (valor) => `$${valor.toLocaleString("es-CO")}`;

const aFila = ({ id, descripcion, categoria, valor }) => ({
    id, descripcion, categoria, valor: formatear(valor)
});

validarGastos(gastos);

console.log("=== Analisis de Gastos ===");

console.log("\nGASTOS REGISTRADOS:");
console.table(gastos.map(aFila));

console.log("\nRESUMEN:");
console.table([
    { concepto: "Total", valor: formatear(calcularTotal(gastos)) },
    { concepto: "Promedio", valor: formatear(calcularPromedio(gastos)) }
]);

console.log("\nGASTO MAYOR:");
console.table([aFila(obtenerGastoMayor(gastos))]);

console.log("\nGASTO MENOR:");
console.table([aFila(obtenerGastoMenor(gastos))]);

const categoriaBuscada = "Alimentación";
console.log(`\nGASTOS DE LA CATEGORIA "${categoriaBuscada}":`);
console.table(filtrarPorCategoria(gastos, categoriaBuscada).map(aFila));

console.log("\nTOTALES POR CATEGORIA:");
console.table(
    Object.entries(calcularTotalesPorCategoria(gastos)).map(([categoria, total]) => ({
        categoria, total: formatear(total)
    }))
);

const masCostosa = obtenerCategoriaMasCostosa(gastos);
console.log("\nCATEGORIA MAS COSTOSA:");
console.table([{ categoria: masCostosa.categoria, total: formatear(masCostosa.total) }]);

const idBuscado = 7;
const gastoEncontrado = buscarGastoPorId(gastos, idBuscado);
console.log(`\nGASTO CON ID ${idBuscado}:`);
if (gastoEncontrado) {
    console.table([aFila(gastoEncontrado)]);
} else {
    console.log("No se encontro el gasto");
}