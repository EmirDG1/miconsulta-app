import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

function Inicio() {
  return (
    <Container>
      <div className="text-center mb-5">
        <h1 className="display-4">Bienvenida Dra. Judith Mireya González Núñez</h1>
        <p className="lead text-muted">
          Tu espacio de trabajo para consultas médicas y generación de recetas naturales
        </p>
      </div>

      <Row className="g-4">
        <Col md={6} lg={3}>
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-person-plus-fill" style={{ fontSize: '3rem', color: '#0d6efd' }}></i>
              </div>
              <Card.Title>Paciente Nuevo</Card.Title>
              <Card.Text>Registrar un nuevo paciente en el sistema</Card.Text>
              <Link to="/pacientes/nuevo">
                <Button variant="primary" className="w-100">Registrar Paciente</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={3}>
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-search" style={{ fontSize: '3rem', color: '#0d6efd' }}></i>
              </div>
              <Card.Title>Buscar Paciente</Card.Title>
              <Card.Text>Buscar y consultar expedientes existentes</Card.Text>
              <Link to="/pacientes">
                <Button variant="outline-primary" className="w-100">Buscar</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={3}>
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-file-text-fill" style={{ fontSize: '3rem', color: '#0d6efd' }}></i>
              </div>
              <Card.Title>Ver Expedientes</Card.Title>
              <Card.Text>Revisar historial de consultas y recetas</Card.Text>
              <Link to="/expedientes">
                <Button variant="outline-primary" className="w-100">Ver Todos</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={3}>
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-gear-fill" style={{ fontSize: '3rem', color: '#0d6efd' }}></i>
              </div>
              <Card.Title>Configuración</Card.Title>
              <Card.Text>Configurar datos del consultorio</Card.Text>
              <Link to="/configuracion">
                <Button variant="outline-primary" className="w-100">Configurar</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <Card className="bg-light">
            <Card.Body>
              <Card.Title>Acceso Rápido</Card.Title>
              <Card.Text>Funciones frecuentes del sistema</Card.Text>
              <ul>
                <li>Registra pacientes nuevos o busca pacientes existentes</li>
                <li>Crea consultas médicas con signos vitales y diagnósticos</li>
                <li>Genera recetas automáticas para imprimir o enviar</li>
                <li>Mantén un historial completo de expedientes médicos</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Inicio;
