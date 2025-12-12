# Sistema de Login - MiConsulta App

## Descripción

Se ha agregado un sistema de autenticación completo al proyecto MiConsulta. Ahora los usuarios deben iniciar sesión para acceder a la aplicación.

## Características

- **Login seguro**: Contraseñas encriptadas con bcrypt
- **Tokens JWT**: Sesiones de 24 horas
- **Rutas protegidas**: Solo usuarios autenticados pueden acceder
- **Cerrar sesión**: Botón en la barra de navegación

## Credenciales de Prueba

Para probar el sistema, usa estas credenciales:

```
Usuario: admin
Contraseña: admin123
```

## Crear Nuevos Usuarios

### Opción 1: Desde el código (recomendado para desarrollo)

Ejecuta el script de creación de usuario:

```bash
cd backend
node scripts/crearUsuario.js
```

Edita el archivo `backend/scripts/crearUsuario.js` para cambiar el usuario, contraseña y nombre.

### Opción 2: Usando la API directamente

Envía una petición POST a `/api/auth/register`:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "doctor",
    "password": "password123",
    "nombre": "Dr. Juan Pérez"
  }'
```

## Estructura del Sistema

### Backend

**Archivos nuevos:**
- `routes/auth.js` - Rutas de login, logout y registro
- `middleware/auth.js` - Middleware para proteger rutas
- `scripts/crearUsuario.js` - Script para crear usuarios

**Archivos modificados:**
- `server.js` - Agregada ruta `/api/auth`
- `config/initDatabase.js` - Agregada tabla `usuarios`

**Nueva tabla en la base de datos:**
```sql
CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)
```

### Frontend

**Archivos nuevos:**
- `pages/Login.js` - Pantalla de inicio de sesión
- `components/ProtectedRoute.js` - Componente para proteger rutas

**Archivos modificados:**
- `App.js` - Agregadas rutas protegidas y ruta de login
- `components/Navbar.js` - Agregado botón de cerrar sesión y nombre de usuario
- `services/api.js` - Agregados interceptores para incluir token en peticiones

## Endpoints de la API

### POST /api/auth/login
Iniciar sesión

**Request:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "admin",
    "nombre": "Administrador"
  }
}
```

### GET /api/auth/verify
Verificar si el token es válido

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "valid": true,
  "user": {
    "id": 1,
    "username": "admin"
  }
}
```

### POST /api/auth/register
Crear nuevo usuario

**Request:**
```json
{
  "username": "doctor",
  "password": "password123",
  "nombre": "Dr. Juan Pérez"
}
```

**Response:**
```json
{
  "message": "Usuario creado exitosamente",
  "userId": 2
}
```

## Seguridad

- Las contraseñas se encriptan con bcrypt (10 rondas)
- Los tokens JWT expiran después de 24 horas
- Las rutas están protegidas con middleware de autenticación
- Si el token expira, el usuario es redirigido automáticamente al login

## Próximos Pasos

1. Cambiar la contraseña del usuario admin
2. Crear usuarios para cada doctor/personal
3. (Opcional) Agregar roles de usuario (admin, doctor, recepcionista)
4. (Opcional) Agregar recuperación de contraseña
