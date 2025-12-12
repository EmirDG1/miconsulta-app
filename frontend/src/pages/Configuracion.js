import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { configuracionAPI } from '../services/api';

function Configuracion() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    nombreConsultorio: '', direccionConsultorio: '',
    telefonoConsultorio: '', emailConsultorio: '',
    nombreDoctor: '', cedulaDoctor: '', especialidad: ''
  });

  useEffect(() => {
    cargarConfiguracion();
  }, []);

  const cargarConfiguracion = async () => {
    try {
      const response = await configuracionAPI.get();
      if (response.data) {
        setFormData({
          nombreConsultorio: response.data.nombreConsultorio || '',
          direccionConsultorio: response.data.direccionConsultorio || '',
          telefonoConsultorio: response.data.telefonoConsultorio || '',
          emailConsultorio: response.data.emailConsultorio || '',
          nombreDoctor: response.data.nombreDoctor || '',
          cedulaDoctor: response.data.cedulaDoctor || '',
          especialidad: response.data.especialidad || ''
        });
      }
    } catch (err) {
      console.error('Error:', err);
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
    setSuccess(false);

    try {
      await configuracionAPI.save(formData);
      setSuccess(true);
    } catch (err) {
      setError('Error al guardar');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <h2 className="mb-4">Configuración del Consultorio</h2>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">Guardado</Alert>}

      <Form onSubmit={handleSubmit}>
        <h5 className="mb-3">Datos del Consultorio</h5>

        <Form.Group className="mb-3">
          <Form.Label>Nombre del Consultorio</Form.Label>
          <Form.Control
            type="text"
            name="nombreConsultorio"
            value={formData.nombreConsultorio}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Dirección</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            name="direccionConsultorio"
            value={formData.direccionConsultorio}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Teléfono</Form.Label>
          <Form.Control
            type="tel"
            name="telefonoConsultorio"
            value={formData.telefonoConsultorio}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            name="emailConsultorio"
            value={formData.emailConsultorio}
            onChange={handleChange}
          />
        </Form.Group>

        <hr className="my-4" />

        <h5 className="mb-3">Datos del Doctor</h5>

        <Form.Group className="mb-3">
          <Form.Label>Nombre del Doctor</Form.Label>
          <Form.Control
            type="text"
            name="nombreDoctor"
            value={formData.nombreDoctor}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Cédula Profesional</Form.Label>
          <Form.Control
            type="text"
            name="cedulaDoctor"
            value={formData.cedulaDoctor}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Especialidad</Form.Label>
          <Form.Control
            type="text"
            name="especialidad"
            value={formData.especialidad}
            onChange={handleChange}
          />
        </Form.Group>

        <Button variant="primary" type="submit" disabled={loading}>
          {loading ? 'Guardando...' : 'Guardar'}
        </Button>
      </Form>
    </Container>
  );
}

export default Configuracion;
