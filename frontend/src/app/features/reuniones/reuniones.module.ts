import { NgModule, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  template: `<p>Reuniones - placeholder</p>`
})
class ReunionesPlaceholderComponent {}

@NgModule({
  declarations: [ReunionesPlaceholderComponent],
  imports: [CommonModule, RouterModule.forChild([{ path: '', component: ReunionesPlaceholderComponent }])]
})
export class ReunionesModule {}
