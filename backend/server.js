const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Conexión a PostgreSQL [cite: 64]
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'Examen Parcial 2',
  password: 'Moon1992',
  port: 5432,
});

// Login - Validar credenciales [cite: 34, 58]
app.post('/login', async (req, res) => {
  const { usuario, password } = req.body;
  const result = await pool.query('SELECT * FROM usuarios WHERE username = $1 AND password = $2', [usuario, password]);
  if (result.rows.length > 0) {
    res.status(200).json({ message: "Acceso permitido", user: result.rows[0] });
  } else {
    res.status(401).json({ message: "Credenciales incorrectas" }); [cite, 36]
  }
});

// CRUD Perfil [cite: 59, 60, 62]
app.post('/perfil', async (req, res) => {
  try {
    const { nombre, apellido, edad, correo, telefono, usuario_id } = req.body;
    
    // Si el id llega como undefined, le ponemos null para que Postgres no explote
    const idFinal = usuario_id && usuario_id !== 'undefined' ? parseInt(usuario_id) : null;

    const query = 'INSERT INTO perfil (nombre, apellido, edad, correo, telefono, usuario_id) VALUES ($1, $2, $3, $4, $5, $6)';
    const values = [nombre, apellido, edad, correo, telefono, idFinal];

    await pool.query(query, values);
    res.status(200).json({ message: "Perfil guardado" });
  } catch (err) {
    console.error("Error en DB:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/perfil/:id', async (req, res) => {
  const result = await pool.query('SELECT * FROM perfil WHERE usuario_id = $1', [req.params.id]);
  res.json(result.rows[0]);
});

app.listen(3000, () => console.log('Servidor en puerto 3000'));