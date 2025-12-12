# Guía de Inicio Rápido - MiConsulta

Este documento explica los pasos para ejecutar el sistema MiConsulta en tu computadora.

---

## Requisitos previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 14 o superior)
- **npm** (viene incluido con Node.js)
- Un editor de código como **Visual Studio Code**

---

## 1. Descargar el proyecto

Descarga o clona el proyecto en tu computadora.

---

## 2. Configurar el Backend

### 2.1 Instalar dependencias

1. Abre la carpeta del proyecto en Visual Studio Code
2. Abre una terminal (Terminal → Nueva Terminal)
3. Navega a la carpeta backend:

```bash
cd backend
```

4. Instala las dependencias:

```bash
npm install
```

### 2.2 Configurar variables de entorno

1. Crea un archivo llamado `.env` dentro de la carpeta `backend/`
2. Copia y pega lo siguiente (ajusta los valores según tu base de datos):

```
MYSQLHOST=localhost
MYSQLPORT=3306
MYSQLUSER=root
MYSQLPASSWORD=tu_contraseña
MYSQLDATABASE=miconsulta
JWT_SECRET=miconsulta-secret-key-2024
```

**Nota**: Si usas Railway u otro servicio en la nube, usa las credenciales que te proporcionen.

### 2.3 Iniciar el servidor

```bash
npm start
```

Si todo está correcto, verás:

```
✓ Tabla pacientes creada
✓ Tabla consultas creada
✓ Tabla recetas creada
✓ Tabla configuracion creada
✓ Tabla usuarios creada
✅ Base de datos inicializada correctamente
✅ Servidor en http://localhost:5000
```

---

## 3. Configurar el Frontend

### 3.1 Instalar dependencias

1. Abre **otra terminal** (deja la anterior ejecutándose)
2. Navega a la carpeta frontend:

```bash
cd frontend
```

3. Instala las dependencias:

```bash
npm install
```

### 3.2 Iniciar la aplicación

```bash
npm start
```

Esto abrirá automáticamente la aplicación en tu navegador en `http://localhost:3000`

---

## 4. Crear el primer usuario

### Opción 1: Usar el script (recomendado)

En la terminal del backend, ejecuta:

```bash
node scripts/crearUsuario.js
```

Esto creará un usuario con estas credenciales:

```
Usuario: admin
Contraseña: admin123
```

### Opción 2: Editar el script

1. Abre el archivo `backend/scripts/crearUsuario.js`
2. Cambia los valores de `username`, `password` y `nombre`
3. Guarda y ejecuta: `node scripts/crearUsuario.js`

---

## 5. Iniciar sesión

1. Abre la aplicación en `http://localhost:3000`
2. Verás la pantalla de login
3. Ingresa las credenciales:
   - Usuario: `admin`
   - Contraseña: `admin123`
4. Haz clic en "Iniciar Sesión"

¡Listo! Ya puedes usar el sistema.

---

## 6. Uso del sistema

Una vez dentro puedes:

- ✅ Registrar nuevos pacientes
- ✅ Crear consultas médicas
- ✅ Generar recetas
- ✅ Ver expedientes completos
- ✅ Configurar datos del consultorio
- ✅ Cerrar sesión cuando termines

---

## Problemas comunes

### El servidor no inicia

- Verifica que Node.js esté instalado: `node --version`
- Asegúrate de estar en la carpeta correcta (`backend/` o `frontend/`)
- Revisa que el archivo `.env` esté configurado correctamente

### Error de conexión a la base de datos

- Verifica que las credenciales en `.env` sean correctas
- Si usas MySQL local, asegúrate de que el servicio esté corriendo
- Crea la base de datos manualmente: `CREATE DATABASE miconsulta;`

### El navegador no abre automáticamente

- Abre manualmente: `http://localhost:3000`

### Error "Usuario o contraseña incorrectos"

- Asegúrate de haber creado el usuario con el script
- Verifica que el backend esté corriendo
- Revisa la consola del backend para ver errores

### Puerto 3000 o 5000 ya en uso

- Cierra otras aplicaciones que usen esos puertos
- O cambia el puerto en el código

---

## Comandos útiles

**Backend:**
```bash
cd backend
npm install          # Instalar dependencias
npm start            # Iniciar servidor
node scripts/crearUsuario.js  # Crear usuario
```

**Frontend:**
```bash
cd frontend
npm install          # Instalar dependencias
npm start            # Iniciar aplicación
```

---

## Próximos pasos

- Lee `SISTEMA-LOGIN.md` para entender cómo funciona la autenticación
- Consulta `README.md` para más información del proyecto
- Para desplegar en internet, lee `DEPLOYMENT-RAPIDO.md`

---

## ¿Necesitas ayuda?

Si tienes problemas:

1. Revisa los mensajes de error en la terminal
2. Verifica que todos los pasos se hayan completado
3. Asegúrate de que Node.js y npm estén instalados correctamente

¡Éxito con tu proyecto! 🚀
