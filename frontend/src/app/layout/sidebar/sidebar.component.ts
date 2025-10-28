import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  template: `
  <mat-nav-list>
    <a mat-list-item routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
    <a mat-list-item routerLink="/usuarios" routerLinkActive="active">Usuarios</a>
    <a mat-list-item routerLink="/campanas" routerLinkActive="active">Campañas</a>
    <a mat-list-item routerLink="/reportes" routerLinkActive="active">Reportes</a>
    <a mat-list-item routerLink="/configuracion" routerLinkActive="active">Configuración</a>
  </mat-nav-list>

  `,
  styles: [`
    /* Fondo oscuro para todo el panel lateral */
:host {
  display: block;
  height: 100%;
  background: linear-gradient(135deg, #000434 0%, #0082B8 50%, #0082B8 100%);
  color: #ffffff; /* letras blancas */
}

:host ::ng-deep a.mat-mdc-list-item,
:host ::ng-deep .mat-mdc-list-item .mdc-list-item__primary-text {
  color: #ffffff !important;
}


/* Estilos de los enlaces */
mat-nav-list a {
  color: #ffffff !important;
  font-weight: 500;
  display: block;
  padding: 12px 16px;
  border-radius: 8px;
  transition: background 0.3s ease, color 0.3s ease;
}

/* Hover (al pasar el mouse) */
mat-nav-list a:hover {
  background-color: rgba(251, 249, 245, 1); /* tono naranja translúcido */
  color: #ffa726;
}

/* Enlace activo */
mat-nav-list a.active {
  background-color: rgba(249, 248, 246, 0.3);
  color: #ffb300;
}

  `]
})
export class SidebarComponent {}
