import { gastos } from "./datos.js";

export function esGastoValido(gasto) {
  return (
    gasto != null &&
    typeof gasto === "object" &&
    !Array.isArray(gasto) &&
    Number.isInteger(gasto.id) &&
    gasto.id > 0 &&
    typeof gasto.descripcion === "string" &&
    gasto.descripcion.trim() !== "" &&
    typeof gasto.categoria === "string" &&
    gasto.categoria.trim() !== "" &&
    typeof gasto.valor === "number" &&
    gasto.valor > 0
  );
}

export function validarGastos(gastos){

    if(!Array.isArray(gastos)){
        throw new Error("El parametro 'gastos' debe ser un Array")
    }

    if (!gastos.every(esGastoValido)) {
        throw new Error("Todos los gastos deben ser validos")
    }

    const identificadores = gastos.map((gasto) => gasto.id);

    if (new Set(identificadores).size !== identificadores.length){
        throw new Error("Los identificadores de los gastos deben ser unicos");
    }

    return true;
}

export function calcularTotal(gastos){
    return gastos.reduce((total, gasto) => total + gasto.valor, 0);
}

export function calcularPromedio(gastos){
    if (gastos.length === 0){
        return 0;
    }
    const total = calcularTotal(gastos);
    return total / gastos.length;
}

export function obtenerGastoMayor (gastos) {
    if (gastos.length === 0){
        return null;
    }

    return gastos.reduce((gastoMayor, gasto) =>{
        return gasto.valor > gastoMayor.valor ? gasto : gastoMayor;
    });
}

export function obtenerGastoMenor(gastos){
    if (gastos.length === 0){
        return null;
    }

    return gastos.reduce((gastoMenor, gasto) => {
        return gasto.valor < gastoMenor.valor ? gasto : gastoMenor;
    });
}

export function filtrarPorCategoria(gastos, categoria){
    return gastos.filter(
        (gasto) => gasto.categoria.toLowerCase() === categoria.toLowerCase()
    );
}

export function calcularTotalesPorCategoria(gastos){
    return gastos.reduce((totales, gasto) => {
        const categoria = gasto.categoria;

        if (!totales[categoria]) {
            totales[categoria] = 0;
        }
        totales[categoria] += gasto.valor;
        return totales;
    }, {});

}

export function obtenerCategoriaMasCostosa(gastos){
    if (gastos.length === 0){
        return null;
    }

    const totales = calcularTotalesPorCategoria(gastos);

    const [categoria, total] = Object.entries(totales).reduce((mayor, actual) =>
        actual[1] > mayor[1] ? actual : mayor
    );

    return { categoria, total};
}

export function buscarGastoPorId(gastos, id){
    return gastos.find((gasto) => gasto.id === id)?? null;
}