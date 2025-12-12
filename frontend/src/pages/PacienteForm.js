import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { pacientesAPI } from '../services/api';

function PacienteForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    nombre: '', edad: '', sexo: '', fechaNacimiento: '',
    telefono: '', correo: '', alergias: '',
    enfermedadesPrevias: '', medicamentosActuales: ''
  });

  useEffect(() => {
    if (id) {
      cargarPaciente();
    }
  }, [id]);

  const cargarPaciente = async () => {
    try {
      const response = await pacientesAPI.getById(id);
      const p = response.data;
      setFormData({
        nombre: p.nombre || '',
        edad: p.edad || '',
        sexo: p.sexo || '',
        fechaNacimiento: p.fechaNacimiento ? p.fechaNacimiento.split('T')[0] : '',
        telefono: p.telefono || '',
        correo: p.correo || '',
        alergias: p.alergias || '',
        enfermedadesPrevias: p.enfermedadesPrevias || '',
        medicamentosActuales: p.medicamentosActuales || ''
      });
    } catch (err) {
      setError('Error al cargar');
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = {
        ...formData,
        edad: formData.edad ? parseInt(formData.edad) : null,
        fechaNacimiento: formData.fechaNacimiento || null
      };

      if (id) {
        await pacientesAPI.update(id, data);
      } else {
        await pacientesAPI.create(data);
      }

      setSuccess(true);
      setTimeout(() => navigate('/pacientes'), 1500);
    } catch (err) {
      setError('Error al guardar');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <h2 className="mb-4">{id ? 'Editar Paciente' : 'Nuevo Paciente'}</h2>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">Guardado</Alert>}

      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Nombre Completo *</Form.Label>
              <Form.Control
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={3}>
            <Form.Group className="mb-3">
              <Form.Label>Edad</Form.Label>
              <Form.Control
                type="number"
                name="edad"
                value={formData.edad}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>

          <Col md={3}>
            <Form.Group className="mb-3">
              <Form.Label>Sexo</Form.Label>
              <Form.Select name="sexo" value={formData.sexo} onChange={handleChange}>
                <option value="">Seleccionar...</option>
                <option value="Masculino">Masculino</option>
                <option value="Femenino">Femenino</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Fecha de Nacimiento</Form.Label>
              <Form.Control
                type="date"
                name="fechaNacimiento"
                value={formData.fechaNacimiento}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Teléfono</Form.Label>
              <Form.Control
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Correo</Form.Label>
              <Form.Control
                type="email"
                name="correo"
                value={formData.correo}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Alergias</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            name="alergias"
            value={formData.alergias}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Enfermedades Previas</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            name="enfermedadesPrevias"
            value={formData.enfermedadesPrevias}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Medicamentos Actuales</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            name="medicamentosActuales"
            value={formData.medicamentosActuales}
            onChange={handleChange}
          />
        </Form.Group>

        <div className="d-flex gap-2">
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar'}
          </Button>
          <Button variant="secondary" onClick={() => navigate('/pacientes')}>
            Cancelar
          </Button>
        </div>
      </Form>
    </Container>
  );
}

export default PacienteForm;
