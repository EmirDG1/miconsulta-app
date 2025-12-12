# Configuración de la Base de Datos

## Pasos para configurar MySQL

### 1. Instalar MySQL
- Descarga MySQL desde: https://dev.mysql.com/downloads/
- O instala XAMPP que incluye MySQL y phpMyAdmin

### 2. Crear la base de datos
Tienes dos opciones:

#### Opción A: Usando MySQL Workbench
1. Abre MySQL Workbench
2. Conecta a tu servidor local
3. Abre el archivo `schema.sql`
4. Ejecuta el script completo (botón de rayo ⚡)

#### Opción B: Usando phpMyAdmin (con XAMPP)
1. Inicia XAMPP y arranca MySQL
2. Abre http://localhost/phpmyadmin
3. Clic en "SQL" en el menú superior
4. Copia y pega el contenido de `schema.sql`
5. Clic en "Continuar"

### 3. Verificar que se creó correctamente
Deberías ver la base de datos `miconsulta` con 4 tablas:
- pacientes
- consultas
- recetas
- configuracion

### 4. Configurar las credenciales
1. En la carpeta `backend`, copia `.env.example` a `.env`
2. Edita el archivo `.env` con tus credenciales:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=tu_password
   DB_NAME=miconsulta
   ```

## Estructura de las tablas

### pacientes
Almacena información de los pacientes

### consultas
Guarda cada consulta médica con signos vitales, diagnóstico, tratamiento, etc.

### recetas
Historial de recetas generadas para cada consulta

### configuracion
Datos del consultorio y doctor (solo un registro)
