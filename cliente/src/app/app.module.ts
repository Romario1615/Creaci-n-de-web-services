/*
 * app.module.ts
 * PARTE 3 - Paso 2: Importar librerías para hacer uso de las llamadas HTTP
 * Se agrega HttpClientModule, que permite las conexiones cliente-servidor,
 * y FormsModule para el enlace de datos en los formularios (ngModel).
 */
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; // Módulo para peticiones HTTP
import { FormsModule } from '@angular/forms';            // Módulo para formularios

import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule, // Permite consumir los web services mediante HttpClient
    FormsModule       // Permite usar [(ngModel)] en el formulario del CRUD
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
