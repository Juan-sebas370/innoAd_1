import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

import { ReportesComponent } from './reportes/reportes.component';

const routes: Routes = [
  { path: '', component: ReportesComponent }
];

@NgModule({
  declarations: [
    ReportesComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ]
})
export class AnalyticsModule { }
