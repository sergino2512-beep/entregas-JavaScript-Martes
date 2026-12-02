/*
  Ejercicio 14 - Copia y modificación de arreglos
  Copiar con spread operator, agregar "Audífonos", eliminar el último
  con pop(), comprobar que el original no cambia y combinar arreglos.
*/

const productosOriginales = ["Laptop", "Mouse", "Monitor", "Teclado"];

const copiaProductos = [...productosOriginales];

copiaProductos.push("Audífonos");
console.log("Copia después de push():", copiaProductos);

copiaProductos.pop();
console.log("Copia después de pop():", copiaProductos);

console.log("Original:", productosOriginales);
console.log("Copia:", copiaProductos);

console.log(`El original tiene ${productosOriginales.length} elementos.`);
console.log(`¿El original mantiene sus 4 elementos? ${productosOriginales.length === 4}`);
console.log(`¿Son el mismo arreglo en memoria? ${productosOriginales === copiaProductos}`);

const nuevosProductos = ["Impresora", "Cámara web"];
const productosCombinados = [...productosOriginales, ...nuevosProductos];

console.log("Combinado:", productosCombinados);
console.log(`Total combinado: ${productosCombinados.length}`);
