/*
 * routes/usuario.js
 * PARTE 2 - Paso 2 y 3: Ruteo y Web Services
 * Archivo encargado de realizar las operaciones CRUD
 * hacia la tabla "usuario" de la base de datos.
 */

// Importamos express y creamos el enrutador
const express = require('express');
const router = express.Router();

// Importamos la conexión a la base de datos
const conexion = require('../conexion');

/*
 * READ (todos): Web service para consultar TODOS los usuarios
 * Método: GET  ->  http://localhost:3000/usuario
 */
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM usuario';
    conexion.query(sql, (error, resultados) => {
        if (error) {
            // Si existe un error se responde con código 500 (error del servidor)
            return res.status(500).json({ error: error.message });
        }
        // Respondemos con los resultados en formato JSON
        res.json(resultados);
    });
});

/*
 * READ (uno): Web service para consultar un usuario por su número de cédula
 * Método: GET  ->  http://localhost:3000/usuario/1234567890
 */
router.get('/:cedula', (req, res) => {
    // Obtenemos la cédula enviada como parámetro en la URL
    const cedula = req.params.cedula;
    // Usamos "?" (consulta preparada) para evitar inyección SQL
    const sql = 'SELECT * FROM usuario WHERE cedula = ?';
    conexion.query(sql, [cedula], (error, resultados) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        if (resultados.length === 0) {
            // Si no se encuentra el usuario se responde con código 404 (no encontrado)
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }
        // Respondemos con el primer (y único) resultado
        res.json(resultados[0]);
    });
});

/*
 * CREATE: Web service para insertar un nuevo usuario
 * Método: POST  ->  http://localhost:3000/usuario
 * Los datos del usuario se envían en el cuerpo (body) de la petición en formato JSON
 */
router.post('/', (req, res) => {
    // Extraemos los datos enviados en el body
    const { cedula, nombre, apellido, correo, telefono } = req.body;
    const sql = 'INSERT INTO usuario (cedula, nombre, apellido, correo, telefono) VALUES (?, ?, ?, ?, ?)';
    conexion.query(sql, [cedula, nombre, apellido, correo, telefono], (error, resultado) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        // Código 201: recurso creado correctamente
        res.status(201).json({ mensaje: 'Usuario creado correctamente' });
    });
});

/*
 * UPDATE: Web service para actualizar un usuario existente
 * (Pregunta a: Completar la funcionalidad de actualizar un usuario)
 * Método: PUT  ->  http://localhost:3000/usuario/1234567890
 * La cédula identifica al usuario y los nuevos datos van en el body
 */
router.put('/:cedula', (req, res) => {
    const cedula = req.params.cedula;
    const { nombre, apellido, correo, telefono } = req.body;
    const sql = 'UPDATE usuario SET nombre = ?, apellido = ?, correo = ?, telefono = ? WHERE cedula = ?';
    conexion.query(sql, [nombre, apellido, correo, telefono, cedula], (error, resultado) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        if (resultado.affectedRows === 0) {
            // affectedRows = 0 significa que no existe un usuario con esa cédula
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }
        res.json({ mensaje: 'Usuario actualizado correctamente' });
    });
});

/*
 * DELETE: Web service para eliminar un usuario por su cédula
 * Método: DELETE  ->  http://localhost:3000/usuario/1234567890
 */
router.delete('/:cedula', (req, res) => {
    const cedula = req.params.cedula;
    const sql = 'DELETE FROM usuario WHERE cedula = ?';
    conexion.query(sql, [cedula], (error, resultado) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }
        res.json({ mensaje: 'Usuario eliminado correctamente' });
    });
});

// Exportamos el enrutador para usarlo en index.js
module.exports = router;
