/*
 * conexion.js
 * PARTE 2 - Paso 1: Archivo de conexión
 * Contiene los parámetros para la conexión hacia la base de datos MySQL.
 */

// Importamos el conector a MySQL (mysql2 es compatible con la autenticación de MySQL 8)
const mysql = require('mysql2');

/*
 * Creamos un POOL de conexiones con los parámetros de nuestra base de datos.
 * El pool administra las conexiones automáticamente: si una se pierde,
 * abre otra en la siguiente consulta, y si hay un error lo devuelve
 * de inmediato en lugar de dejar la petición esperando.
 */
const conexion = mysql.createPool({
    host: 'localhost',       // Servidor de base de datos (local)
    user: 'root',            // Usuario de MySQL
    password: '1234',        // Contraseña de MySQL
    database: 'practica_ws', // Nombre de la base de datos creada para la práctica
    connectionLimit: 10      // Número máximo de conexiones simultáneas
});

// Verificamos la conexión al iniciar el servidor
conexion.getConnection((error, conn) => {
    if (error) {
        console.error('Error al conectar a la base de datos:', error.message);
        return;
    }
    console.log('Conexión exitosa a la base de datos practica_ws');
    conn.release(); // Devolvemos la conexión al pool
});

// Exportamos la conexión para poder usarla en otros archivos (routes/usuario.js)
module.exports = conexion;
