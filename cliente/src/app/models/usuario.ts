/*
 * usuario.ts
 * Modelo (interfaz) que representa la estructura de la tabla "usuario"
 * de la base de datos. Permite tipar los datos que viajan entre
 * la aplicación Angular y los web services.
 */
export interface Usuario {
  cedula: string;   // Número de cédula (clave primaria)
  nombre: string;   // Nombres del usuario
  apellido: string; // Apellidos del usuario
  correo: string;   // Correo electrónico
  telefono: string; // Número de teléfono
}
