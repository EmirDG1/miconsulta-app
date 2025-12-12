const express = require('express');
const router = express.Router();
const db = require('../config/database');

// obtener todos
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM pacientes ORDER BY createdAt DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al obtener pacientes' });
  }
});

// buscar por nombre
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    const [rows] = await db.query(
      'SELECT * FROM pacientes WHERE nombre LIKE ? ORDER BY nombre',
      [`%${query}%`]
    );
    res.json(rows);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al buscar' });
  }
});

// obtener uno por id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM pacientes WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'No encontrado' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al obtener paciente' });
  }
});

// crear nuevo
router.post('/', async (req, res) => {
  try {
    const {
      nombre, edad, sexo, fechaNacimiento, telefono, correo,
      alergias, enfermedadesPrevias, medicamentosActuales
    } = req.body;

    const [result] = await db.query(
      `INSERT INTO pacientes (nombre, edad, sexo, fechaNacimiento, telefono, correo, 
       alergias, enfermedadesPrevias, medicamentosActuales) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [nombre, edad, sexo, fechaNacimiento, telefono, correo, alergias, 
       enfermedadesPrevias, medicamentosActuales]
    );

    res.status(201).json({ id: result.insertId, message: 'Creado' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al crear' });
  }
});

// actualizar
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nombre, edad, sexo, fechaNacimiento, telefono, correo,
      alergias, enfermedadesPrevias, medicamentosActuales
    } = req.body;

    await db.query(
      `UPDATE pacientes SET 
       nombre = ?, edad = ?, sexo = ?, fechaNacimiento = ?, telefono = ?, 
       correo = ?, alergias = ?, enfermedadesPrevias = ?, medicamentosActuales = ?
       WHERE id = ?`,
      [nombre, edad, sexo, fechaNacimiento, telefono, correo, alergias, 
       enfermedadesPrevias, medicamentosActuales, id]
    );

    res.json({ message: 'Actualizado' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al actualizar' });
  }
});

// eliminar
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM pacientes WHERE id = ?', [id]);
    res.json({ message: 'Eliminado' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al eliminar' });
  }
});

module.exports = router;
