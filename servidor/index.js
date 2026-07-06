/*
 * index.js
 * Archivo principal del servidor.
 * Práctica: Creación de web services y consumo de estos
 */

// Importamos la dependencia express, instalada con: npm install express --save
const express = require('express');

// Creamos la aplicación del servidor
const app = express();

// Puerto en el que va a escuchar el servidor
const puerto = 3000;

// Middleware que permite recibir datos en formato JSON en el cuerpo (body) de las peticiones
app.use(express.json());

/*
 * PARTE 2 - Paso 4: Añadir encabezados (CORS)
 * Codificamos el encabezado de respuesta para indicarle al navegador
 * que el contenido de esta página es accesible para ciertos orígenes,
 * en este caso la aplicación Angular que corre en http://localhost:4200
 */
app.use((req, res, next) => {
    // Origen permitido (la aplicación Angular)
    res.header('Access-Control-Allow-Origin', '*');
    // Encabezados permitidos en las peticiones
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    // Métodos HTTP permitidos (operaciones CRUD)
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    next(); // Continuamos con la siguiente función/middleware
});

/*
 * PARTE 2 - Paso 2: Ruteo
 * Toda petición que llegue con la palabra "usuario" se redirige
 * hacia el archivo routes/usuario.js que contiene las operaciones CRUD
 */
const rutaUsuario = require('./routes/usuario');
app.use('/usuario', rutaUsuario);

// Ruta raíz para comprobar en el navegador que el servidor funciona
app.get('/', (req, res) => {
    res.send('Servidor de web services funcionando correctamente');
});

// Inicializamos el servidor con: node index.js
app.listen(puerto, () => {
    console.log(`Servidor escuchando en http://localhost:${puerto}`);
});
