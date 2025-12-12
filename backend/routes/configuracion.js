const express = require('express');
const router = express.Router();
const db = require('../config/database');

// obtener config
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM configuracion LIMIT 1');
    
    if (rows.length === 0) {
      return res.json(null);
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error' });
  }
});

// guardar config
router.post('/', async (req, res) => {
  try {
    const {
      nombreConsultorio, direccionConsultorio, telefonoConsultorio,
      emailConsultorio, nombreDoctor, cedulaDoctor,
      especialidad, logoUrl, recetaTemplate
    } = req.body;

    const [existing] = await db.query('SELECT id FROM configuracion LIMIT 1');

    if (existing.length > 0) {
      // actualizar
      await db.query(
        `UPDATE configuracion SET 
         nombreConsultorio = ?, direccionConsultorio = ?, telefonoConsultorio = ?,
         emailConsultorio = ?, nombreDoctor = ?, cedulaDoctor = ?,
         especialidad = ?, logoUrl = ?, recetaTemplate = ?
         WHERE id = ?`,
        [
          nombreConsultorio, direccionConsultorio, telefonoConsultorio,
          emailConsultorio, nombreDoctor, cedulaDoctor,
          especialidad, logoUrl, recetaTemplate, existing[0].id
        ]
      );
      res.json({ message: 'Actualizada' });
    } else {
      // crear
      const [result] = await db.query(
        `INSERT INTO configuracion (
          nombreConsultorio, direccionConsultorio, telefonoConsultorio,
          emailConsultorio, nombreDoctor, cedulaDoctor,
          especialidad, logoUrl, recetaTemplate
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          nombreConsultorio, direccionConsultorio, telefonoConsultorio,
          emailConsultorio, nombreDoctor, cedulaDoctor,
          especialidad, logoUrl, recetaTemplate
        ]
      );
      res.status(201).json({ id: result.insertId, message: 'Creada' });
    }
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al guardar' });
  }
});

module.exports = router;
