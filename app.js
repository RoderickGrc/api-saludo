const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// POST /saludo endpoint
app.post('/saludo', (req, res) => {
  const { nombre } = req.body;

  if (!nombre) {
    return res.status(400).json({ error: "El campo 'nombre' es requerido en el cuerpo de la solicitud." });
  }

  const greeting = `Buenas noches ${nombre}`;

  // Collect all request metadata
  const metadata = {
    method: req.method,
    url: req.originalUrl,
    headers: req.headers,
    body: req.body,
    query: req.query,
    ip: req.ip,
    // You can add more metadata as needed, e.g., protocol, hostname, etc.
    protocol: req.protocol,
    hostname: req.hostname,
    path: req.path,
    secure: req.secure,
    subdomains: req.subdomains,
    fresh: req.fresh,
    stale: req.stale,
    xhr: req.xhr,
    route: req.route,
    params: req.params
  };

  res.json({
    mensaje: greeting,
    metadatos_solicitud: metadata
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Servidor Express escuchando en http://localhost:${port}`);
});
