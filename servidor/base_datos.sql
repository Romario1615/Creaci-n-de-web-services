-- base_datos.sql
-- Script para crear la base de datos y la tabla "usuario" de la práctica.
-- Ejecutar en MySQL Workbench o en la consola:  mysql -u root -p < base_datos.sql

-- Creamos la base de datos si no existe
CREATE DATABASE IF NOT EXISTS practica_ws;
USE practica_ws;

-- Creamos la tabla usuario
CREATE TABLE IF NOT EXISTS usuario (
    cedula   VARCHAR(10) PRIMARY KEY,  -- Número de cédula (identificador único)
    nombre   VARCHAR(50) NOT NULL,     -- Nombres del usuario
    apellido VARCHAR(50) NOT NULL,     -- Apellidos del usuario
    correo   VARCHAR(100),             -- Correo electrónico
    telefono VARCHAR(10)               -- Número de teléfono
);

-- Insertamos el registro con los datos personales del estudiante
INSERT INTO usuario (cedula, nombre, apellido, correo, telefono) VALUES
('0928698620', 'Romario Javier', 'Alban Moreta', 'rom94159@gmail.com', '0990000000');

-- Verificamos los datos insertados
SELECT * FROM usuario;
