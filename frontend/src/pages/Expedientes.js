import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Table, Alert } from 'react-bootstrap';
import { pacientesAPI } from '../services/api';

function Expedientes() {
  const [pacientes, setPacientes] = useState([]);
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
      setError('Error al cargar');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <h2 className="mb-4">Expedientes Médicos</h2>

      {error && <Alert variant="danger">{error}</Alert>}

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
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pacientes.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">
                  No hay expedientes
                </td>
              </tr>
            ) : (
              pacientes.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>{p.edad || '-'}</td>
                  <td>{p.sexo || '-'}</td>
                  <td>{p.telefono || '-'}</td>
                  <td>
                    <Link 
                      to={`/expedientes/${p.id}`}
                      className="btn btn-primary btn-sm"
                    >
                      Ver Expediente
                    </Link>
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

export default Expedientes;
