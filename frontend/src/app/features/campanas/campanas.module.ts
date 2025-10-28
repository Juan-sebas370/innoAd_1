import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

import { ListaCampanasComponent } from './lista-campanas/lista-campanas.component';
import { CrearCampanaComponent } from './crear-campana/crear-campana.component';


const routes: Routes = [
  { path: '', component: CrearCampanaComponent },
  { path: '', component: ListaCampanasComponent },
  { path: 'lista', component: ListaCampanasComponent }
];

@NgModule({
  declarations: [
    ListaCampanasComponent,
    CrearCampanaComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes),
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ]
})
export class CampanasModule { }
