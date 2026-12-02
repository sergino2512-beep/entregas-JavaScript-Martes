# Módulo II — Analizador de gastos

Proyecto educativo para practicar funciones,
arreglos, objetos y métodos de JavaScript.

## Requisitos

- Node.js 20 o superior
- Editor de código

## Ejecución

```bash
npm start
```

## Estructura

- `main.js`: coordinación de la aplicación y salida por consola
- `src/datos.js`: datos de prueba
- `src/analizador.js`: funciones de negocio

## Funciones

- `esGastoValido` / `validarGastos`: validación de entradas
- `calcularTotal`: suma de todos los gastos
- `calcularPromedio`: promedio de los gastos
- `obtenerGastoMayor` / `obtenerGastoMenor`: gasto de mayor y menor valor
- `filtrarPorCategoria`: gastos de una categoría
- `calcularTotalesPorCategoria`: total agrupado por categoría
- `obtenerCategoriaMasCostosa`: categoría con mayor total
- `buscarGastoPorId`: búsqueda de un gasto por su id

## Resultados esperados

- Total: $1.650.000 COP
- Promedio: $183.333,333 COP
- Gasto mayor: Tecnología ($300.000)
- Gasto menor: Entretenimiento ($100.000)
- Categoría más costosa: Tecnología ($300.000)
- Gasto con id 7: Tecnología

## Buenas prácticas

- Funciones con una responsabilidad
- Uso de const y let
- Validación de entradas
- Uso de import y export
- Evitar mutaciones innecesarias
