import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UsuariosRoutingModule } from './usuarios-routing.module';

import { ListaUsuariosComponent } from './lista-usuarios/lista-usuarios.component';
import { CrearUsuarioComponent } from './crear-usuario/crear-usuario.component';


@NgModule({
  declarations: [
    ListaUsuariosComponent,
    CrearUsuarioComponent
    
  ],
  imports: [
    CommonModule,
    FormsModule,
    UsuariosRoutingModule
  ],
  exports: [
    ListaUsuariosComponent
    
  ]
})
export class UsuariosModule { }
