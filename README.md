# Universidad XYZ - API Backend

##  Descripción
API RESTful para la gestión de estudiantes y cursos, desarrollada con arquitectura de microservicios para la Universidad Tecnológica XYZ.

## Tecnologías
- Node.js
- Express.js
- MySQL/MariaDB
- Git & GitHub
- Jest + Supertest (pruebas)

## Estructura del Proyecto
universidad-xyz/
├── estudiantes-ms/ # Microservicio de estudiantes (puerto 3001)
├── cursos-ms/ # Microservicio de cursos (puerto 3002)
├── api-gateway/ # API Gateway (puerto 3000)
├── database.sql # Script de base de datos
└── package.json # Dependencias

## Base de Datos
1. Crear la base de datos ejecutando `database.sql` en MySQL/MariaDB
2. Configurar las credenciales en los archivos `.env` de cada microservicio

## Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/41954896-Karlos/universidad-xyz-backend.git
cd universidad-xyz-backend

# Microservicio de estudiantes
cd estudiantes-ms && npm install

# Microservicio de cursos
cd ../cursos-ms && npm install

# API Gateway
cd ../api-gateway && npm install

Crear archivo .env en cada microservicio con:

estudiantes-ms/.env:
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=universidad
cursos-ms/.env:

env
PORT=3002
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=universidad
api-gateway/.env:

env
PORT=3000
Iniciar los 3 servicios (en terminales separadas):
Terminal 1 - Estudiantes (puerto 3001):

bash
cd estudiantes-ms
node src/server.js
Terminal 2 - Cursos (puerto 3002):

bash
cd cursos-ms
node src/server.js
Terminal 3 - API Gateway (puerto 3000):

bash
cd api-gateway
node src/server.js