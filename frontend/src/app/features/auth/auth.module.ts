import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AuthRoutingModule } from './auth-routing.modules';
import { LoginComponent } from './login/login.component';

@NgModule({
  declarations: [
    LoginComponent // ✅ Declarado solo aquí
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    AuthRoutingModule // ✅ Rutas internas de autenticación
  ]
})
export class AuthModule { }
