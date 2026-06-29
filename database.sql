-- Crear la base de datos principal
CREATE DATABASE IF NOT EXISTS universidad;
USE universidad;

-- 1. Tabla de estudiantes
CREATE TABLE IF NOT EXISTS estudiantes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(20) UNIQUE NOT NULL,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo VARCHAR(100) UNIQUE NOT NULL,
    carrera VARCHAR(100) NOT NULL
);

-- 2. Tabla de cursos
CREATE TABLE IF NOT EXISTS cursos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(20) UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    creditos INT NOT NULL,
    docente VARCHAR(100) NOT NULL
);

-- Datos de ejemplo para estudiantes
INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera) VALUES
('E001', 'Juan', 'Pérez', 'juan@email.com', 'Ingeniería'),
('E002', 'María', 'Gómez', 'maria@email.com', 'Medicina'),
('E003', 'Carlos', 'López', 'carlos@email.com', 'Arquitectura');

-- Datos de ejemplo para cursos
INSERT INTO cursos (codigo, nombre, creditos, docente) VALUES
('C001', 'Matemáticas', 4, 'Dr. Ruiz'),
('C002', 'Física', 3, 'Dra. Torres'),
('C003', 'Programación', 5, 'Ing. Castro');