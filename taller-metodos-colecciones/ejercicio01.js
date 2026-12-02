const precios = [50000, 120000, 80000, 200000, 35000];

const aplicarDescuento = (precios) => precios.map((precio) => precio * 0.9);

console.log("Precios originales:", precios);
console.log("Precios con descuento:", aplicarDescuento(precios));
