# MiConsulta - Sistema de Consultas Médicas

Este proyecto es un sistema completo para el registro de pacientes, consultas médicas y recetas. Incluye un sistema de autenticación seguro para proteger la información médica.

El sistema permite al médico registrar pacientes, llevar un control de sus consultas, generar recetas y gestionar expedientes de forma segura.

---

## Tecnologías utilizadas

### Backend
- Node.js
- Express
- MySQL (Railway)
- JWT para autenticación
- bcryptjs para encriptación

### Frontend
- React.js
- Bootstrap 5
- React Router
- Axios

---

## Funcionalidades principales

- **Sistema de Login**: Autenticación segura con usuario y contraseña
- **Registro de pacientes**: Datos completos del paciente
- **Consultas médicas**: Registro detallado de cada consulta
- **Generación de recetas**: Recetas médicas personalizadas
- **Expedientes**: Historial completo por paciente
- **Configuración**: Datos del consultorio y doctor

---

## Estructura del proyecto

```
miconsulta/
├── backend/              # Servidor Node.js + Express
│   ├── config/          # Configuración de BD
│   ├── routes/          # Rutas de la API
│   ├── middleware/      # Middleware de autenticación
│   ├── scripts/         # Scripts útiles
│   └── server.js        # Archivo principal
│
├── frontend/            # Aplicación React
│   ├── src/
│   │   ├── components/  # Componentes reutilizables
│   │   ├── pages/       # Páginas de la app
│   │   └── services/    # Servicios API
│   └── public/
│
├── README.md
├── INICIO-RAPIDO.md     # Guía de instalación
└── SISTEMA-LOGIN.md     # Documentación del login
```

---

## Credenciales de acceso

Para acceder al sistema usa:

```
Usuario: admin
Contraseña: admin123
```

**IMPORTANTE**: Cambia estas credenciales en producción.

---

## Instalación y ejecución

### Opción 1: Inicio rápido (recomendado)

Consulta el archivo `INICIO-RAPIDO.md` para instrucciones detalladas paso a paso.

### Opción 2: Manual

**1. Instalar dependencias del backend:**
```bash
cd backend
npm install
```

**2. Configurar variables de entorno:**
Crea un archivo `.env` en la carpeta `backend/`:
```
MYSQLHOST=tu-host
MYSQLPORT=3306
MYSQLUSER=tu-usuario
MYSQLPASSWORD=tu-contraseña
MYSQLDATABASE=railway
JWT_SECRET=tu-clave-secreta
```

**3. Iniciar el backend:**
```bash
npm start
```

**4. Instalar dependencias del frontend:**
```bash
cd frontend
npm install
```

**5. Iniciar el frontend:**
```bash
npm start
```

La aplicación estará disponible en `http://localhost:3000`

---

## Sistema de autenticación

El proyecto incluye un sistema de login completo. Para más información consulta `SISTEMA-LOGIN.md`.

**Características:**
- Contraseñas encriptadas
- Tokens JWT con expiración de 24 horas
- Rutas protegidas
- Sesión persistente

---

## Crear nuevos usuarios

Ejecuta el script de creación:

```bash
cd backend
node scripts/crearUsuario.js
```

Edita el archivo para cambiar el usuario y contraseña.

---

## Despliegue

El proyecto está listo para desplegarse en:

- **Base de datos**: Railway (MySQL)
- **Backend**: Render
- **Frontend**: Vercel

Consulta `DEPLOYMENT-RAPIDO.md` para instrucciones de despliegue.

---

## Seguridad

✅ Contraseñas encriptadas con bcrypt  
✅ Autenticación con JWT  
✅ Rutas protegidas  
✅ Validación de tokens  
✅ Sesiones con expiración  

---

## Próximas mejoras

- Roles de usuario (admin, doctor, recepcionista)
- Recuperación de contraseña
- Historial de cambios en expedientes
- Reportes y estadísticas
- Exportación de datos

---

## Documentación adicional

- `INICIO-RAPIDO.md` - Guía de instalación paso a paso
- `SISTEMA-LOGIN.md` - Documentación del sistema de autenticación
- `DEPLOYMENT-RAPIDO.md` - Guía de despliegue en la nube

---

## Autor

Proyecto desarrollado como sistema de gestión médica.

---

## Licencia

Este proyecto es de uso educativo y profesional.
