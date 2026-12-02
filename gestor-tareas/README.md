# Gestor de Tareas en JavaScript

## Objetivo
Aplicación de consola que administra tareas en memoria: crear, listar, buscar, actualizar, eliminar, filtrar, resumir y ordenar, usando funciones y métodos de arreglos de JavaScript.

## Requisitos
- Node.js 20 o superior
- No requiere instalar dependencias

## Estructura
```
gestor-tareas/
├── package.json
├── README.md
├── src/
│   ├── tareas.js
│   └── main.js
└── tests/
    └── tareas.test.js
```

- `src/tareas.js`: funciones de negocio (exportadas).
- `src/main.js`: demostración de las operaciones en consola.
- `tests/tareas.test.js`: pruebas de casos normales, inválidos y límite.

## Comandos
```bash
node --version
node src/main.js
node --test
```

## Decisiones de diseño
- **Inmutabilidad:** las funciones que modifican devuelven un arreglo nuevo (spread, map, filter) y no cambian el arreglo recibido.
- **ID único:** se calcula como el mayor ID existente + 1, para no repetir IDs después de eliminar tareas.
- **Validación de título:** se usa trim() para rechazar cadenas vacías o compuestas solo por espacios.
- **Validación de estado:** solo se aceptan pendiente, en_progreso y completada; cualquier otro valor lanza un error.
- **find() devuelve null:** cuando no encuentra la tarea, se convierte undefined en null con ??.
- **sort() sin mutar:** se ordena una copia ([...tareas]) porque sort() modifica el arreglo original.
- **every() con arreglo vacío:** every() devuelve true en un arreglo vacío, por eso se verifica primero que haya al menos una tarea.