const express = require('express');
const router = express.Router();
const db = require('../config/database');

// recetas de un paciente
router.get('/paciente/:pacienteId', async (req, res) => {
  try {
    const { pacienteId } = req.params;
    const [rows] = await db.query(
      'SELECT * FROM recetas WHERE pacienteId = ? ORDER BY fechaGeneracion DESC',
      [pacienteId]
    );
    res.json(rows);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error' });
  }
});

// receta por consulta
router.get('/consulta/:consultaId', async (req, res) => {
  try {
    const { consultaId } = req.params;
    const [rows] = await db.query(
      'SELECT * FROM recetas WHERE consultaId = ? LIMIT 1',
      [consultaId]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'No encontrada' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error' });
  }
});

// una receta por id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM recetas WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'No encontrada' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error' });
  }
});

// crear receta
router.post('/', async (req, res) => {
  try {
    const { consultaId, pacienteId, contenidoReceta } = req.body;

    const [result] = await db.query(
      'INSERT INTO recetas (consultaId, pacienteId, contenidoReceta) VALUES (?, ?, ?)',
      [consultaId, pacienteId, contenidoReceta]
    );

    res.status(201).json({ id: result.insertId, message: 'Creada' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al crear' });
  }
});

// eliminar
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM recetas WHERE id = ?', [id]);
    res.json({ message: 'Eliminada' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al eliminar' });
  }
});

module.exports = router;
