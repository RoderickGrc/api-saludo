const axios = require('axios');

async function testVpsServer() {
  try {
    const response = await axios.post('http://saludo.thecrimsonlegacy.com/saludo', {
      nombre: 'Roderick'
    });
    console.log('Respuesta del servidor VPS:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error al conectar con el servidor VPS:', error.message);
    if (error.response) {
      console.error('Datos de error:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

testVpsServer();
