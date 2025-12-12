# 🚀 Guía de Instalación - MiConsulta con Login

Esta guía te ayudará a instalar y ejecutar el proyecto paso a paso.

---

## ✅ Paso 1: Descargar el proyecto

1. Descarga el archivo `miconsulta-con-login.zip`
2. Descomprímelo en una carpeta de tu computadora
3. Abre la carpeta `miconsulta-main/miconsulta` en Visual Studio Code

---

## ✅ Paso 2: Instalar Node.js (si no lo tienes)

1. Ve a https://nodejs.org/
2. Descarga la versión LTS (recomendada)
3. Instálala con las opciones por defecto
4. Verifica la instalación abriendo una terminal y escribiendo:

```bash
node --version
npm --version
```

Deberías ver los números de versión.

---

## ✅ Paso 3: Configurar el Backend

### 3.1 Abrir terminal en VS Code

1. En VS Code, ve al menú: **Terminal → Nueva Terminal**
2. Navega a la carpeta backend:

```bash
cd backend
```

### 3.2 Instalar dependencias

```bash
npm install
```

Espera a que termine (puede tardar 1-2 minutos).

### 3.3 Configurar la base de datos

**Opción A: Base de datos local (SQLite o MySQL local)**

Crea un archivo llamado `.env` dentro de la carpeta `backend/`:

```
MYSQLHOST=localhost
MYSQLPORT=3306
MYSQLUSER=root
MYSQLPASSWORD=tu_contraseña
MYSQLDATABASE=miconsulta
JWT_SECRET=miconsulta-secret-2024
```

**Opción B: Base de datos en Railway (recomendado)**

Si ya tienes Railway configurado, usa las credenciales que te dieron:

```
MYSQLHOST=containers-us-west-xxx.railway.app
MYSQLPORT=6543
MYSQLUSER=root
MYSQLPASSWORD=tu_contraseña_de_railway
MYSQLDATABASE=railway
JWT_SECRET=miconsulta-secret-2024
```

### 3.4 Iniciar el servidor

```bash
npm start
```

Deberías ver:

```
✓ Tabla pacientes creada
✓ Tabla consultas creada
✓ Tabla recetas creada
✓ Tabla configuracion creada
✓ Tabla usuarios creada
✅ Base de datos inicializada correctamente
✅ Servidor en http://localhost:5000
```

**¡Perfecto! El backend está funcionando.** Deja esta terminal abierta.

---

## ✅ Paso 4: Crear el primer usuario

### 4.1 Abrir otra terminal

En VS Code: **Terminal → Nueva Terminal** (ahora tendrás 2 terminales)

### 4.2 Ejecutar el script

```bash
cd backend
node scripts/crearUsuario.js
```

Verás:

```
✅ Usuario creado exitosamente
Usuario: admin
Contraseña: admin123
```

**Guarda estas credenciales**, las necesitarás para entrar.

---

## ✅ Paso 5: Configurar el Frontend

### 5.1 En la segunda terminal

```bash
cd frontend
```

(Si estás en `backend/`, primero haz `cd ..` y luego `cd frontend`)

### 5.2 Instalar dependencias

```bash
npm install
```

Espera a que termine (1-2 minutos).

### 5.3 Iniciar la aplicación

```bash
npm start
```

Esto abrirá automáticamente tu navegador en `http://localhost:3000`

---

## ✅ Paso 6: Iniciar Sesión

1. Verás la pantalla de login
2. Ingresa:
   - **Usuario**: `admin`
   - **Contraseña**: `admin123`
3. Haz clic en **"Iniciar Sesión"**

**¡Listo! Ya estás dentro del sistema.** 🎉

---

## 🎯 Uso del Sistema

Ahora puedes:

- **Registrar pacientes**: Ve a "Pacientes" → "Nuevo Paciente"
- **Crear consultas**: Busca un paciente y haz clic en "Nueva Consulta"
- **Generar recetas**: Desde una consulta, haz clic en "Generar Receta"
- **Ver expedientes**: Ve a "Expedientes" para ver el historial completo
- **Configurar**: Ve a "Configuración" para cambiar datos del consultorio

---

## 🔄 Cómo Iniciar el Sistema Después

Una vez instalado, solo necesitas:

**Terminal 1 (Backend):**
```bash
cd backend
npm start
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

---

## ❌ Problemas Comunes

### "npm no se reconoce como comando"

**Solución**: Instala Node.js desde https://nodejs.org/

### "Error al conectar con la base de datos"

**Solución**: 
- Verifica que el archivo `.env` esté en la carpeta `backend/`
- Revisa que las credenciales sean correctas
- Si usas MySQL local, asegúrate de que esté corriendo

### "Puerto 3000 ya está en uso"

**Solución**: Cierra otras aplicaciones que usen ese puerto, o presiona `Ctrl+C` en la terminal y vuelve a iniciar.

### "Usuario o contraseña incorrectos"

**Solución**: 
- Asegúrate de haber ejecutado `node scripts/crearUsuario.js`
- Usa exactamente: `admin` / `admin123`
- Verifica que el backend esté corriendo

### El navegador no abre automáticamente

**Solución**: Abre manualmente `http://localhost:3000` en tu navegador

---

## 📱 Crear Más Usuarios

Para crear más usuarios (doctores, recepcionistas):

1. Abre `backend/scripts/crearUsuario.js`
2. Cambia los valores:
   ```javascript
   const username = 'doctor1';
   const password = 'password123';
   const nombre = 'Dr. Juan Pérez';
   ```
3. Guarda el archivo
4. Ejecuta: `node scripts/crearUsuario.js`

---

## 🌐 Desplegar en Internet

Si quieres que tu sistema esté disponible en internet:

1. **Base de datos**: Usa Railway (gratis)
2. **Backend**: Usa Render (gratis)
3. **Frontend**: Usa Vercel (gratis)

Consulta el archivo `DEPLOYMENT-RAPIDO.md` para instrucciones detalladas.

---

## 📚 Más Información

- `README.md` - Información general del proyecto
- `SISTEMA-LOGIN.md` - Documentación técnica del login
- `CAMBIOS-REALIZADOS.md` - Lista de cambios en el código

---

## 💡 Consejos

✅ Mantén las dos terminales abiertas mientras uses el sistema  
✅ Guarda las credenciales en un lugar seguro  
✅ Cambia la contraseña del admin en producción  
✅ Haz backups de tu base de datos regularmente  

---

## 🎉 ¡Felicidades!

Ya tienes tu sistema de consultas médicas funcionando con login seguro.

**¿Necesitas ayuda?** Revisa los archivos de documentación o los mensajes de error en las terminales.

¡Éxito con tu proyecto! 🚀
