const bcrypt = require('bcryptjs');
const db = require('../config/database');

const crearUsuario = async () => {
  try {
    const username = 'admin';
    const password = 'admin123';
    const nombre = 'Administrador';

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      'INSERT INTO usuarios (username, password, nombre) VALUES (?, ?, ?)',
      [username, hashedPassword, nombre]
    );

    console.log('✅ Usuario creado exitosamente');
    console.log('Usuario:', username);
    console.log('Contraseña:', password);
    console.log('ID:', result.insertId);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error al crear usuario:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      console.log('El usuario ya existe');
    }
    process.exit(1);
  }
};

crearUsuario();
