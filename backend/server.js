const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const initDatabase = require('./config/initDatabase');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// middlewares
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));

// rutas
const pacientesRoutes = require('./routes/pacientes');
const consultasRoutes = require('./routes/consultas');
const recetasRoutes = require('./routes/recetas');
const configuracionRoutes = require('./routes/configuracion');
const authRoutes = require('./routes/auth');

app.use('/api/pacientes', pacientesRoutes);
app.use('/api/consultas', consultasRoutes);
app.use('/api/recetas', recetasRoutes);
app.use('/api/configuracion', configuracionRoutes);
app.use('/api/auth', authRoutes);

// ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Servidor funcionando' });
});

// inicializar base de datos y luego iniciar servidor
initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Servidor en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  });
