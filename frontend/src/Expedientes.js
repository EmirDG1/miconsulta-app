import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function Expedientes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [paciente, setPaciente] = useState(null);
  const [consultas, setConsultas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, [id]);

  const cargarDatos = async () => {
    try {
      const token = localStorage.getItem('token');
      
      const resPaciente = await fetch(`${process.env.REACT_APP_API_URL}/pacientes/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const dataPaciente = await resPaciente.json();
      setPaciente(dataPaciente);

      const resConsultas = await fetch(`${process.env.REACT_APP_API_URL}/consultas/paciente/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const dataConsultas = await resConsultas.json();
      setConsultas(dataConsultas);

      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!paciente) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">Paciente no encontrado</div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>📋 Expediente Médico</h2>
        <button className="btn btn-secondary" onClick={() => navigate('/pacientes')}>
          ← Volver a Pacientes
        </button>
      </div>

      <div className="card mb-4">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Información del Paciente</h5>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-6">
              <p><strong>Nombre:</strong> {paciente.nombre}</p>
              <p><strong>Fecha de Nacimiento:</strong> {new Date(paciente.fecha_nacimiento).toLocaleDateString()}</p>
              <p><strong>Género:</strong> {paciente.genero}</p>
            </div>
            <div className="col-md-6">
              <p><strong>Teléfono:</strong> {paciente.telefono}</p>
              <p><strong>Email:</strong> {paciente.email}</p>
              <p><strong>Dirección:</strong> {paciente.direccion}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header bg-success text-white">
          <h5 className="mb-0">Historial de Consultas</h5>
        </div>
        <div className="card-body">
          {consultas.length === 0 ? (
            <div className="alert alert-info">
              No hay consultas registradas para este paciente.
            </div>
          ) : (
            <div className="accordion" id="consultasAccordion">
              {consultas.map((consulta, index) => (
                <div className="accordion-item" key={consulta.id}>
                  <h2 className="accordion-header" id={`heading${consulta.id}`}>
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#collapse${consulta.id}`}
                      aria-expanded="false"
                      aria-controls={`collapse${consulta.id}`}
                    >
                      <strong>Consulta #{index + 1}</strong> - {new Date(consulta.fecha).toLocaleDateString()} - {consulta.motivo}
                    </button>
                  </h2>
                  <div
                    id={`collapse${consulta.id}`}
                    className="accordion-collapse collapse"
                    aria-labelledby={`heading${consulta.id}`}
                    data-bs-parent="#consultasAccordion"
                  >
                    <div className="accordion-body">
                      <div className="row">
                        <div className="col-md-6">
                          <p><strong>Fecha:</strong> {new Date(consulta.fecha).toLocaleString()}</p>
                          <p><strong>Motivo:</strong> {consulta.motivo}</p>
                          <p><strong>Diagnóstico:</strong> {consulta.diagnostico}</p>
                        </div>
                        <div className="col-md-6">
                          <p><strong>Tratamiento:</strong> {consulta.tratamiento}</p>
                          <p><strong>Notas:</strong> {consulta.notas || 'Sin notas adicionales'}</p>
                        </div>
                      </div>
                      
                      {consulta.recetas && consulta.recetas.length > 0 && (
                        <div className="mt-3">
                          <h6 className="text-primary">💊 Recetas Médicas:</h6>
                          <ul className="list-group">
                            {consulta.recetas.map((receta) => (
                              <li className="list-group-item" key={receta.id}>
                                <strong>{receta.medicamento}</strong> - {receta.dosis}
                                <br />
                                <small className="text-muted">Duración: {receta.duracion} - {receta.instrucciones}</small>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 text-center">
        <button className="btn btn-primary" onClick={() => navigate(`/consultas/nueva/${id}`)}>
          ➕ Nueva Consulta
        </button>
      </div>
    </div>
  );
}

export default Expedientes;
