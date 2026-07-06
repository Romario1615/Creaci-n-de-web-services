/*
 * app.component.ts
 * PARTE 3 - Paso 3: Consumir web services
 * Controlador del componente principal. Usa las funciones del service
 * (que devuelven promesas) mediante funciones ASÍNCRONAS (async/await)
 * para realizar las operaciones CRUD contra los web services.
 */
import { Component, OnInit } from '@angular/core';
import { UsuarioService } from './services/usuario.service';
import { Usuario } from './models/usuario';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Consumo de Web Services - Práctica';

  // Lista de usuarios que se muestra en la tabla
  usuarios: Usuario[] = [];

  // Objeto enlazado al formulario mediante [(ngModel)]
  usuario: Usuario = this.usuarioVacio();

  // Cédula ingresada para la búsqueda individual
  cedulaBusqueda: string = '';

  // Resultado de la búsqueda por cédula
  usuarioEncontrado: Usuario | null = null;

  // Bandera para saber si el formulario está en modo edición (actualizar)
  modoEdicion: boolean = false;

  // Mensaje informativo para el usuario de la aplicación
  mensaje: string = '';

  // Inyectamos el service que consume los web services
  constructor(private usuarioService: UsuarioService) { }

  // Al iniciar el componente cargamos la lista de usuarios
  ngOnInit(): void {
    this.listarUsuarios();
  }

  // Devuelve un objeto usuario con los campos vacíos (para limpiar el formulario)
  usuarioVacio(): Usuario {
    return { cedula: '', nombre: '', apellido: '', correo: '', telefono: '' };
  }

  /*
   * READ (todos): función asíncrona que consulta todos los usuarios.
   * "await" espera a que la promesa del service se resuelva
   * antes de asignar los datos a la tabla.
   */
  async listarUsuarios(): Promise<void> {
    try {
      this.usuarios = await this.usuarioService.obtenerUsuarios();
    } catch (error) {
      this.mensaje = 'Error al consultar los usuarios. ¿Está encendido el servidor?';
    }
  }

  /*
   * READ (uno): función asíncrona para consultar un usuario por su cédula
   */
  async buscarPorCedula(): Promise<void> {
    if (!this.cedulaBusqueda) {
      this.mensaje = 'Ingrese una cédula para buscar';
      return;
    }
    try {
      this.usuarioEncontrado = await this.usuarioService.obtenerUsuarioPorCedula(this.cedulaBusqueda);
      this.mensaje = 'Usuario encontrado';
    } catch (error) {
      this.usuarioEncontrado = null;
      this.mensaje = 'No existe un usuario con la cédula ' + this.cedulaBusqueda;
    }
  }

  /*
   * CREATE / UPDATE: guarda el usuario del formulario.
   * Si está en modo edición actualiza (PUT), caso contrario crea (POST).
   */
  async guardarUsuario(): Promise<void> {
    // Validamos que los campos obligatorios estén llenos
    if (!this.usuario.cedula || !this.usuario.nombre || !this.usuario.apellido) {
      this.mensaje = 'La cédula, el nombre y el apellido son obligatorios';
      return;
    }
    try {
      if (this.modoEdicion) {
        // Pregunta a: funcionalidad de ACTUALIZAR un usuario
        await this.usuarioService.actualizarUsuario(this.usuario);
        this.mensaje = 'Usuario actualizado correctamente';
      } else {
        await this.usuarioService.crearUsuario(this.usuario);
        this.mensaje = 'Usuario creado correctamente';
      }
      // Limpiamos el formulario y refrescamos la tabla
      this.cancelarEdicion();
      await this.listarUsuarios();
    } catch (error) {
      this.mensaje = 'Error al guardar el usuario';
    }
  }

  /*
   * Carga los datos de un usuario de la tabla en el formulario
   * para poder editarlos (paso previo a actualizar).
   */
  editarUsuario(usuario: Usuario): void {
    // Se crea una copia para no modificar la tabla mientras se edita
    this.usuario = { ...usuario };
    this.modoEdicion = true;
    this.mensaje = 'Editando al usuario con cédula ' + usuario.cedula;
  }

  // Sale del modo edición y limpia el formulario
  cancelarEdicion(): void {
    this.usuario = this.usuarioVacio();
    this.modoEdicion = false;
  }

  /*
   * DELETE: función asíncrona que elimina un usuario por su cédula
   */
  async eliminarUsuario(cedula: string): Promise<void> {
    // Pedimos confirmación antes de eliminar
    if (!confirm('¿Está seguro de eliminar al usuario con cédula ' + cedula + '?')) {
      return;
    }
    try {
      await this.usuarioService.eliminarUsuario(cedula);
      this.mensaje = 'Usuario eliminado correctamente';
      await this.listarUsuarios();
    } catch (error) {
      this.mensaje = 'Error al eliminar el usuario';
    }
  }
}
