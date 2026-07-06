/*
 * usuario.service.ts
 * PARTE 3 - Paso 1: Crear un service
 * Configura las funciones que van a consumir los web services expuestos por Node.js.
 * Estas funciones usan promesas y programación funcional.
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root' // El servicio está disponible en toda la aplicación
})
export class UsuarioService {

  // URL base de los web services expuestos por el servidor Node.js
  private urlBase = 'http://localhost:3000/usuario';

  // Inyectamos HttpClient para poder realizar las peticiones HTTP
  constructor(private http: HttpClient) { }

  /*
   * READ (todos): consume el web service GET /usuario
   * firstValueFrom convierte el Observable de HttpClient en una PROMESA
   */
  obtenerUsuarios(): Promise<Usuario[]> {
    return firstValueFrom(this.http.get<Usuario[]>(this.urlBase));
  }

  /*
   * READ (uno): consume el web service GET /usuario/:cedula
   * Consulta un usuario por su número de cédula
   */
  obtenerUsuarioPorCedula(cedula: string): Promise<Usuario> {
    return firstValueFrom(this.http.get<Usuario>(`${this.urlBase}/${cedula}`));
  }

  /*
   * CREATE: consume el web service POST /usuario
   * Envía el nuevo usuario en el cuerpo de la petición
   */
  crearUsuario(usuario: Usuario): Promise<any> {
    return firstValueFrom(this.http.post(this.urlBase, usuario));
  }

  /*
   * UPDATE: consume el web service PUT /usuario/:cedula
   * (Pregunta a: Completar la funcionalidad de actualizar un usuario)
   */
  actualizarUsuario(usuario: Usuario): Promise<any> {
    return firstValueFrom(this.http.put(`${this.urlBase}/${usuario.cedula}`, usuario));
  }

  /*
   * DELETE: consume el web service DELETE /usuario/:cedula
   */
  eliminarUsuario(cedula: string): Promise<any> {
    return firstValueFrom(this.http.delete(`${this.urlBase}/${cedula}`));
  }
}
