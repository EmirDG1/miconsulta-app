const express = require('express');
const router = express.Router();
const db = require('../config/database');

// consultas de un paciente
router.get('/paciente/:pacienteId', async (req, res) => {
  try {
    const { pacienteId } = req.params;
    const [rows] = await db.query(
      'SELECT * FROM consultas WHERE pacienteId = ? ORDER BY fecha DESC',
      [pacienteId]
    );
    res.json(rows);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al obtener consultas' });
  }
});

// una consulta por id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM consultas WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'No encontrada' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error' });
  }
});

// crear consulta
router.post('/', async (req, res) => {
  try {
    const {
      pacienteId, motivo, presionArterial, frecuenciaCardiaca, peso,
      sintomas, diagnostico, tratamiento, medicamentos, estudios,
      indicaciones, recomendaciones, tratamientoAprox, proximaCita,
      grasaCorporal, glucosa, medida, enAyunas, ejercicio,
      duracionEjercicio, duracionTratamiento
    } = req.body;

    const [result] = await db.query(
      `INSERT INTO consultas (
        pacienteId, motivo, presionArterial, frecuenciaCardiaca, peso,
        sintomas, diagnostico, tratamiento, medicamentos, estudios,
        indicaciones, recomendaciones, tratamientoAprox, proximaCita,
        grasaCorporal, glucosa, medida, enAyunas, ejercicio,
        duracionEjercicio, duracionTratamiento
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        pacienteId, motivo, presionArterial, frecuenciaCardiaca, peso,
        sintomas, diagnostico, tratamiento, medicamentos, estudios,
        indicaciones, recomendaciones, tratamientoAprox, proximaCita,
        grasaCorporal, glucosa, medida, enAyunas, ejercicio,
        duracionEjercicio, duracionTratamiento
      ]
    );

    res.status(201).json({ id: result.insertId, message: 'Creada' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al crear' });
  }
});

// actualizar consulta
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      motivo, presionArterial, frecuenciaCardiaca, peso,
      sintomas, diagnostico, tratamiento, medicamentos,
      estudios, indicaciones, recomendaciones, tratamientoAprox,
      proximaCita, grasaCorporal, glucosa, medida,
      enAyunas, ejercicio, duracionEjercicio, duracionTratamiento
    } = req.body;

    await db.query(
      `UPDATE consultas SET 
       motivo = ?, presionArterial = ?, frecuenciaCardiaca = ?, peso = ?,
       sintomas = ?, diagnostico = ?, tratamiento = ?, medicamentos = ?,
       estudios = ?, indicaciones = ?, recomendaciones = ?, tratamientoAprox = ?,
       proximaCita = ?, grasaCorporal = ?, glucosa = ?, medida = ?,
       enAyunas = ?, ejercicio = ?, duracionEjercicio = ?, duracionTratamiento = ?
       WHERE id = ?`,
      [
        motivo, presionArterial, frecuenciaCardiaca, peso,
        sintomas, diagnostico, tratamiento, medicamentos,
        estudios, indicaciones, recomendaciones, tratamientoAprox,
        proximaCita, grasaCorporal, glucosa, medida,
        enAyunas, ejercicio, duracionEjercicio, duracionTratamiento, id
      ]
    );

    res.json({ message: 'Actualizada' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Error al actualizar' });
  }
});

module.exports = router;
