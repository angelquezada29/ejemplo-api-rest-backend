const express = require('express');
const db = require('./database');
const cors = require('cors');

const app = express();
app.use(express.json());
const PORT = 3000;

// Habilitar CORS para todas las rutas
app.use(cors());

// Endpoint GET /usuarios
app.get('/usuarios', (req, res) => {
  db.all("SELECT * FROM usuarios", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});