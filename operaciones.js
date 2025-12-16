const fs = require('fs');

// Ruta del JSON donde se almacenan las citas
const rutaCitas = './citas.json';

// Función para registrar una nueva cita
const registrar = (nombre, edad, animal, color, enfermedad) => {
  try {
    // 1. Leer el archivo citas.json
    const data = fs.readFileSync(rutaCitas, 'utf8');

    // 2. Convertir el JSON a arreglo de JS
    const citas = JSON.parse(data);

    // 3. Crear el nuevo objeto cita
    const nuevaCita = {
      nombre,
      edad,
      animal,
      color,
      enfermedad,
    };

    // 4. Agregar la nueva cita al arreglo
    citas.push(nuevaCita);

    // 5. Guardar el arreglo actualizado en el JSON
    fs.writeFileSync(rutaCitas, JSON.stringify(citas, null, 2));

    console.log('✅ Cita registrada con éxito:');
    console.log(nuevaCita);
  } catch (error) {
    console.log('❌ Error al registrar la cita:', error.message);
  }
};

// Función para leer todas las citas
const leer = () => {
  try {
    // 1. Leer el archivo citas.json
    const data = fs.readFileSync(rutaCitas, 'utf8');

    // 2. Para convertir el JSON a arreglo de JS
    const citas = JSON.parse(data);

    console.log('📋 Citas registradas:');
    console.log(citas);
  } catch (error) {
    console.log('❌ Error al leer las citas:', error.message);
  }
};

// Exportacion de las funciones
module.exports = {
  registrar,
  leer,
};
