const { registrar, leer } = require('./operaciones');

// process.argv es un arreglo:
// [0] = ruta de node
// [1] = ruta de index.js
// [2] = operación (registrar / leer)
// [3] en adelante = argumentos de la operación

const [,, operacion, nombre, edad, animal, color, enfermedad] = process.argv;

// Evaluar qué operación ejecutar si es registrar o leer
if (operacion === 'registrar') {
  // Validación para asegurarme de que todos los datos estén presentes
  if (!nombre || !edad || !animal || !color || !enfermedad) {
    console.log('❌ Faltan datos. Uso:');
    console.log('node index.js registrar nombre "edad" tipo_animal color enfermedad');
  } else {
    registrar(nombre, edad, animal, color, enfermedad);
  }
}

if (operacion === 'leer') {
  leer();
}
