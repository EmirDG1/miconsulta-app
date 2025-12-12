import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Table, Button, Form, InputGroup, Alert } from 'react-bootstrap';
import { pacientesAPI } from '../services/api';

function Pacientes() {
  const [pacientes, setPacientes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarPacientes();
  }, []);

  const cargarPacientes = async () => {
    try {
      setLoading(true);
      const response = await pacientesAPI.getAll();
      setPacientes(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar pacientes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const buscarPacientes = async () => {
    if (!searchQuery.trim()) {
      cargarPacientes();
      return;
    }

    try {
      setLoading(true);
      const response = await pacientesAPI.search(searchQuery);
      setPacientes(response.data);
      setError(null);
    } catch (err) {
      setError('Error al buscar');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const eliminarPaciente = async (id) => {
    if (!window.confirm('¿Eliminar este paciente?')) {
      return;
    }

    try {
      await pacientesAPI.delete(id);
      cargarPacientes();
    } catch (err) {
      setError('Error al eliminar');
      console.error(err);
    }
  };

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Pacientes</h2>
        <Link to="/pacientes/nuevo">
          <Button variant="primary">Nuevo Paciente</Button>
        </Link>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <InputGroup className="mb-4">
        <Form.Control
          placeholder="Buscar por nombre..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && buscarPacientes()}
        />
        <Button variant="outline-secondary" onClick={buscarPacientes}>
          Buscar
        </Button>
        <Button variant="outline-secondary" onClick={cargarPacientes}>
          Ver Todos
        </Button>
      </InputGroup>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Edad</th>
              <th>Sexo</th>
              <th>Teléfono</th>
              <th>Correo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pacientes.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">
                  No hay pacientes
                </td>
              </tr>
            ) : (
              pacientes.map((paciente) => (
                <tr key={paciente.id}>
                  <td>{paciente.id}</td>
                  <td>{paciente.nombre}</td>
                  <td>{paciente.edad || '-'}</td>
                  <td>{paciente.sexo || '-'}</td>
                  <td>{paciente.telefono || '-'}</td>
                  <td>{paciente.correo || '-'}</td>
                  <td>
                    <Link to={`/pacientes/${paciente.id}/consulta`}>
                      <Button variant="success" size="sm" className="me-2">
                        Consulta
                      </Button>
                    </Link>
                    <Link to={`/pacientes/${paciente.id}/editar`}>
                      <Button variant="warning" size="sm" className="me-2">
                        Editar
                      </Button>
                    </Link>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => eliminarPaciente(paciente.id)}
                    >
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default Pacientes;
