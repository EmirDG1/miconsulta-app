-- Script para crear la base de datos del sistema de consultas médicas
-- Ejecutar este script en MySQL Workbench o phpMyAdmin

-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS miconsulta;
USE miconsulta;

-- Tabla de pacientes
CREATE TABLE IF NOT EXISTS pacientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  edad INT,
  sexo VARCHAR(20),
  fechaNacimiento DATETIME,
  correo VARCHAR(320),
  telefono VARCHAR(20),
  alergias TEXT,
  enfermedadesPrevias TEXT,
  medicamentosActuales TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de consultas médicas
CREATE TABLE IF NOT EXISTS consultas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pacienteId INT NOT NULL,
  fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  motivo TEXT,
  -- Signos vitales
  presionArterial VARCHAR(20),
  frecuenciaCardiaca INT,
  peso VARCHAR(10),
  -- Información médica
  sintomas TEXT,
  diagnostico TEXT,
  tratamiento TEXT,
  medicamentos TEXT,
  estudios TEXT,
  indicaciones TEXT,
  recomendaciones TEXT,
  -- Campos para plantilla de receta personalizada
  tratamientoAprox TEXT,
  proximaCita VARCHAR(100),
  grasaCorporal VARCHAR(50),
  glucosa VARCHAR(50),
  medida VARCHAR(50),
  enAyunas TEXT,
  ejercicio TEXT,
  duracionEjercicio VARCHAR(100),
  duracionTratamiento VARCHAR(100),
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (pacienteId) REFERENCES pacientes(id) ON DELETE CASCADE
);

-- Tabla de recetas generadas
CREATE TABLE IF NOT EXISTS recetas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  consultaId INT NOT NULL,
  pacienteId INT NOT NULL,
  contenidoReceta TEXT,
  fechaGeneracion DATETIME DEFAULT CURRENT_TIMESTAMP,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (consultaId) REFERENCES consultas(id) ON DELETE CASCADE,
  FOREIGN KEY (pacienteId) REFERENCES pacientes(id) ON DELETE CASCADE
);

-- Tabla de configuración del consultorio
CREATE TABLE IF NOT EXISTS configuracion (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombreConsultorio VARCHAR(255),
  direccionConsultorio TEXT,
  telefonoConsultorio VARCHAR(50),
  emailConsultorio VARCHAR(320),
  nombreDoctor VARCHAR(255),
  cedulaDoctor VARCHAR(50),
  especialidad VARCHAR(255),
  logoUrl TEXT,
  recetaTemplate TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertar configuración por defecto
INSERT INTO configuracion (nombreDoctor, especialidad) 
VALUES ('Dra. Judith Mireya González Núñez', 'Medicina Natural');
