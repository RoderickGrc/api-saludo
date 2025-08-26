const axios = require('axios');

async function testLocalServer() {
  try {
    const response = await axios.post('http://localhost:3000/saludo', {
      nombre: 'Roderick'
    });
    console.log('Respuesta del servidor local:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error al conectar con el servidor local:', error.message);
    if (error.response) {
      console.error('Datos de error:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

testLocalServer();
