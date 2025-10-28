import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 👈 necesario para [(ngModel)]
import { RouterModule } from '@angular/router';
import { ConfiguracionComponent } from './configuracion.component'; // 👈 importa tu componente real

@NgModule({
  declarations: [
    ConfiguracionComponent // 👈 declara el componente aquí
  ],
  imports: [
    CommonModule,
    FormsModule, // 👈 importa FormsModule
    RouterModule.forChild([
      { path: '', component: ConfiguracionComponent } // 👈 usa tu componente real
    ])
  ]
})
export class ConfiguracionModule { }
