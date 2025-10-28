import { NgModule, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({ template: `<p>Tareas - placeholder</p>` })
class TareasPlaceholderComponent {}

@NgModule({
  declarations: [TareasPlaceholderComponent],
  imports: [CommonModule, RouterModule.forChild([{ path: '', component: TareasPlaceholderComponent }])]
})
export class TareasModule {}
