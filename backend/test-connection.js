const mysql = require('mysql2/promise');

async function testConnection() {
  console.log('🔍 Probando conexión a Railway...\n');
  
  const config = {
    host: 'crossover.proxy.rlwy.net',
    port: 17847,
    user: 'root',
    password: 'NBDZMLbVEuiIoECTXkEwbkQWVwbyzupQ',
    database: 'railway',
    connectTimeout: 10000
  };

  console.log('Configuración:');
  console.log('Host:', config.host);
  console.log('Port:', config.port);
  console.log('User:', config.user);
  console.log('Database:', config.database);
  console.log('\nIntentando conectar...\n');

  try {
    const connection = await mysql.createConnection(config);
    console.log('✅ ¡Conexión exitosa!');
    console.log('La base de datos está funcionando correctamente.\n');
    
    const [rows] = await connection.query('SELECT 1 + 1 AS result');
    console.log('✅ Query de prueba exitosa:', rows[0].result);
    
    await connection.end();
    console.log('\n✅ Todo funciona correctamente.');
    console.log('El problema puede estar en el archivo .env o en cómo se carga.');
  } catch (error) {
    console.error('❌ Error de conexión:', error.message);
    console.error('Código de error:', error.code);
    console.error('\n📝 Posibles causas:');
    
    if (error.code === 'ECONNREFUSED') {
      console.error('- El puerto 17847 puede estar bloqueado por firewall');
      console.error('- Railway puede estar pausado o inactivo');
      console.error('- La IP puede estar bloqueada por Railway');
    } else if (error.code === 'ETIMEDOUT') {
      console.error('- La conexión tardó demasiado (timeout)');
      console.error('- Verifica tu conexión a internet');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('- Usuario o contraseña incorrectos');
    }
  }
}

testConnection();
