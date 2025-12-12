// inicializar base de datos automaticamente
const db = require('./database');

const initDatabase = async () => {
  try {
    console.log('Inicializando base de datos...');

    // tabla pacientes
    await db.query(`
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
      )
    `);
    console.log('✓ Tabla pacientes creada');

    // tabla consultas
    await db.query(`
      CREATE TABLE IF NOT EXISTS consultas (
        id INT AUTO_INCREMENT PRIMARY KEY,
        pacienteId INT NOT NULL,
        fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
        motivo TEXT,
        presionArterial VARCHAR(20),
        frecuenciaCardiaca INT,
        peso VARCHAR(10),
        sintomas TEXT,
        diagnostico TEXT,
        tratamiento TEXT,
        medicamentos TEXT,
        estudios TEXT,
        indicaciones TEXT,
        recomendaciones TEXT,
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
      )
    `);
    console.log('✓ Tabla consultas creada');

    // tabla recetas
    await db.query(`
      CREATE TABLE IF NOT EXISTS recetas (
        id INT AUTO_INCREMENT PRIMARY KEY,
        consultaId INT NOT NULL,
        pacienteId INT NOT NULL,
        contenidoReceta TEXT,
        fechaGeneracion DATETIME DEFAULT CURRENT_TIMESTAMP,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (consultaId) REFERENCES consultas(id) ON DELETE CASCADE,
        FOREIGN KEY (pacienteId) REFERENCES pacientes(id) ON DELETE CASCADE
      )
    `);
    console.log('✓ Tabla recetas creada');

    // tabla configuracion
    await db.query(`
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
      )
    `);
    console.log('✓ Tabla configuracion creada');

    // tabla usuarios
    await db.query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        nombre VARCHAR(255) NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ Tabla usuarios creada');

    // insertar configuracion por defecto si no existe
    const [rows] = await db.query('SELECT COUNT(*) as count FROM configuracion');
    if (rows[0].count === 0) {
      await db.query(`
        INSERT INTO configuracion (nombreDoctor, especialidad) 
        VALUES ('Dra. Judith Mireya González Núñez', 'Medicina Natural')
      `);
      console.log('✓ Configuración por defecto insertada');
    }

    console.log('✅ Base de datos inicializada correctamente');
  } catch (error) {
    console.error('❌ Error al inicializar la base de datos:', error);
    throw error;
  }
};

module.exports = initDatabase;
