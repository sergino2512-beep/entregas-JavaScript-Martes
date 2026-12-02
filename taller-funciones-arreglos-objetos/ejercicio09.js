/*
  Ejercicio 09 - Sistema de inventario básico
  Funciones contarAgotados, contarBajoStock (mayor que 0 y menor que 5),
  total de unidades y, como reto, la cantidad más alta sin Math.max().
*/

const inventario = [15, 8, 0, 23, 4, 12, 0];

function contarAgotados(inventario) {
  let contador = 0;
  for (const cantidad of inventario) {
    if (cantidad === 0) {
      contador++;
    }
  }
  return contador;
}

function contarBajoStock(inventario) {
  let contador = 0;
  for (const cantidad of inventario) {
    if (cantidad > 0 && cantidad < 5) {
      contador++;
    }
  }
  return contador;
}

function totalUnidades(inventario) {
  let total = 0;
  for (const cantidad of inventario) {
    total += cantidad;
  }
  return total;
}

function cantidadMasAlta(inventario) {
  let mayor = inventario[0];
  for (const cantidad of inventario) {
    if (cantidad > mayor) {
      mayor = cantidad;
    }
  }
  return mayor;
}

function mostrarReporte(inventario) {
  console.log("Inventario:", inventario);
  console.log(`Productos agotados: ${contarAgotados(inventario)}`);
  console.log(`Productos con bajo stock: ${contarBajoStock(inventario)}`);
  console.log(`Total de unidades: ${totalUnidades(inventario)}`);
  console.log(`Cantidad más alta: ${cantidadMasAlta(inventario)}`);
  console.log("-----");
}

mostrarReporte(inventario);
mostrarReporte([3, 0, 1, 50]);
mostrarReporte([10, 10, 10]);
