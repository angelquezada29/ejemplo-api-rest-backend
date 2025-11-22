const sqlite3 = require('sqlite3').verbose();

// Crear/abrir base de datos local
const db = new sqlite3.Database('./mi_base.db');

// Crear tabla usuarios si no existe
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL
  )`);

  // Insertar datos de ejemplo si la tabla está vacía
  db.get("SELECT COUNT(*) as count FROM usuarios", (err, row) => {
    if (row.count === 0) {
      const stmt = db.prepare("INSERT INTO usuarios (nombre, email) VALUES (?, ?)");
      stmt.run("Juan Pérez", "juan@example.com");
      stmt.run("María López", "maria@example.com");
      stmt.finalize();
    }
  });
});

module.exports = db;