# Práctica: Creación de web services y consumo de estos

**Arquitectura:** cliente–servidor
**Servidor:** Node.js + Express + MySQL (carpeta `servidor/`)
**Cliente:** Angular 19 (carpeta `cliente/`)

---

## PARTE 1: Preparar el servidor

| Paso | Actividad | Comando / archivo |
|------|-----------|-------------------|
| 1 | Crear el directorio del servidor y abrirlo en el editor | carpeta `servidor/` |
| 2 | Configurar e inicializar el servidor | `index.js` → `node index.js` |
| 3 | Generar package.json | `npm init` |
| 4 | Instalar express | `npm install express --save` |
| 5 | Instalar el conector MySQL | `npm install mysql --save` (se añadió también `mysql2` por compatibilidad con la autenticación de MySQL 8) |
| 6 | Acoplar dependencias | `index.js` usa `require('express')` y las rutas |

**Comprobación en el navegador:** `http://localhost:3000/` → "Servidor de web services funcionando correctamente"

## PARTE 2: Conexión a la base de datos y ruteo

- **`conexion.js`**: parámetros de conexión a la base `practica_ws` (host, usuario, contraseña, base de datos).
- **`routes/usuario.js`**: operaciones CRUD hacia la tabla `usuario`.
- **`index.js`**: toda petición con la palabra "usuario" se redirige a `routes/usuario.js` mediante `app.use('/usuario', rutaUsuario)`.
- **Web service por cédula**: `GET http://localhost:3000/usuario/:cedula`.
- **Encabezados (CORS)**: en `index.js` se añaden `Access-Control-Allow-Origin`, `Access-Control-Allow-Headers` y `Access-Control-Allow-Methods` para que el navegador permita el acceso desde la aplicación Angular.

### Web services expuestos

| Operación | Método | URL |
|-----------|--------|-----|
| Consultar todos | GET | `http://localhost:3000/usuario` |
| Consultar por cédula | GET | `http://localhost:3000/usuario/1750000000` |
| Crear | POST | `http://localhost:3000/usuario` |
| Actualizar | PUT | `http://localhost:3000/usuario/1750000000` |
| Eliminar | DELETE | `http://localhost:3000/usuario/1750000000` |

**Pruebas:** consultar la URL de cédula directamente en el navegador y luego repetir todas las operaciones en Postman (adjuntar capturas).

## PARTE 3: Consumo de web services en Angular

- **Paso 1 – Service** (`cliente/src/app/services/usuario.service.ts`): funciones que consumen los web services usando **promesas** (`firstValueFrom` convierte el Observable de `HttpClient` en promesa) y programación funcional.
- **Paso 2 – Librerías HTTP** (`cliente/src/app/app.module.ts`): se importa `HttpClientModule`, que permite las conexiones cliente-servidor (y `FormsModule` para el formulario).
- **Paso 3 – Consumo** (`cliente/src/app/app.component.ts`): mediante **funciones asíncronas** (`async/await`) se consultan los datos de un usuario y se realizan todas las operaciones CRUD.

---

## SECCIÓN DE PREGUNTAS/ACTIVIDADES

### a. Completar la funcionalidad de actualizar un usuario

Se implementó en tres capas:

1. **Servidor** — `servidor/routes/usuario.js`: web service `PUT /usuario/:cedula` que ejecuta `UPDATE usuario SET nombre = ?, apellido = ?, correo = ?, telefono = ? WHERE cedula = ?` y responde 404 si la cédula no existe.
2. **Service Angular** — `usuario.service.ts`: función `actualizarUsuario(usuario)` que hace `http.put()` y devuelve una promesa.
3. **Componente** — `app.component.ts`: el botón *Editar* de la tabla carga el usuario en el formulario (`modoEdicion = true`, con la cédula bloqueada porque es la clave primaria) y el botón *Actualizar* llama a `guardarUsuario()`, que invoca `await this.usuarioService.actualizarUsuario(this.usuario)` y refresca la tabla.

### b. ¿Cómo funcionan las promesas en programación?

Una **promesa** (Promise) es un objeto que representa el resultado futuro de una operación asíncrona: algo que todavía no termina (una petición HTTP, una consulta a base de datos, un temporizador). La promesa actúa como un "recibo" que se entrega inmediatamente y que en algún momento se completará.

Una promesa pasa por tres estados:

1. **Pendiente (pending):** la operación aún se está ejecutando.
2. **Cumplida (fulfilled/resolved):** la operación terminó con éxito y la promesa entrega un valor (por ejemplo, los datos del usuario consultado).
3. **Rechazada (rejected):** la operación falló y la promesa entrega un error.

Para consumir su resultado se usan los métodos `then()` (éxito), `catch()` (error) y `finally()` (siempre), que además permiten encadenar operaciones asíncronas sin anidar callbacks. En esta práctica, `firstValueFrom(this.http.get(...))` devuelve una promesa que se resuelve cuando el web service responde con los datos, o se rechaza si el servidor devuelve un error.

### c. ¿Qué es una función asíncrona?

Una **función asíncrona** es una función declarada con la palabra clave `async`, que siempre devuelve una promesa y que permite usar el operador `await` en su interior. `await` "pausa" la ejecución de esa función (sin bloquear el resto del programa) hasta que la promesa se resuelva, y entonces entrega su valor como si fuera código secuencial normal. Esto hace que el código asíncrono sea mucho más legible que las cadenas de `then()`.

Ejemplo de la práctica (`app.component.ts`):

```typescript
async buscarPorCedula(): Promise<void> {
  try {
    // await espera la respuesta del web service sin bloquear la interfaz
    this.usuarioEncontrado = await this.usuarioService.obtenerUsuarioPorCedula(this.cedulaBusqueda);
  } catch (error) {
    this.mensaje = 'No existe un usuario con esa cédula';
  }
}
```

Si la promesa se rechaza, el error se captura con un bloque `try/catch` normal.

---

## Guía de capturas sugeridas para el informe

1. Carpeta del servidor abierta en el editor.
2. `node index.js` en la terminal y el navegador mostrando `http://localhost:3000/`.
3. `npm init`, `npm install express --save`, `npm install mysql --save`.
4. Código de `index.js`, `conexion.js` y `routes/usuario.js`.
5. Script `base_datos.sql` ejecutado y `SELECT * FROM usuario` con **sus datos personales**.
6. Consulta por cédula en el navegador: `http://localhost:3000/usuario/SU_CEDULA`.
7. Las 5 operaciones probadas en Postman (GET, GET por cédula, POST, PUT, DELETE).
8. Código de `usuario.service.ts`, `app.module.ts` y `app.component.ts`.
9. Aplicación Angular (`ng serve`) mostrando: búsqueda por cédula, creación, edición/actualización y eliminación de un usuario.
