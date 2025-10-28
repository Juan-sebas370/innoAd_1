import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

import { ListaDispositivosComponent } from './lista-dispositivos/lista-dispositivos.component';

const routes: Routes = [
  { path: '', component: ListaDispositivosComponent }
];

@NgModule({
  declarations: [
    ListaDispositivosComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ]
})
export class DispositivosModule { }
