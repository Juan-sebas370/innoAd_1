import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-lista-usuarios',
  template: `
    <div class="usuarios-container">
      <h1>Gestión de Usuarios</h1>
      <p>Lista de usuarios del sistema InnoAd</p>
      
      <div class="users-list">
        <div *ngFor="let usuario of usuarios" class="user-card">
          <h3>{{usuario.nombre}} {{usuario.apellido}}</h3>
          <p>{{usuario.email}}</p>
          <span class="role-badge">{{usuario.rol}}</span>
          <span class="status" [class.active]="usuario.activo">
            {{usuario.activo ? 'Activo' : 'Inactivo'}}
          </span>
        </div>
      </div>
      
      
      <button (click)="goBack()">Volver al Dashboard</button>
    </div>
  `,
  styles: [`
    .usuarios-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #000434 0%, #0082B8 50%, #0082B8 100%);
      padding: 20px;
      color: white;
      font-family: 'Rajdhani', sans-serif;
    }
    
    h1 {
      color: #00d4ff;
      font-size: 2.5rem;
      margin-bottom: 10px;
    }
    
    .users-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      margin: 30px 0;
    }
    
    .user-card {
      background: rgba(255,255,255,0.1);
      border-radius: 10px;
      padding: 20px;
      border: 1px solid rgba(255,255,255,0.2);
    }
    
    .role-badge {
      background: rgba(0,212,255,0.2);
      color: #00d4ff;
      padding: 4px 12px;
      border-radius: 15px;
      font-size: 0.8rem;
    }
    
    .status.active {
      color: #39ff14;
    }
    
    button {
      background: linear-gradient(135deg, #00d4ff, #ff0080);
      border: none;
      padding: 12px 24px;
      border-radius: 8px;
      color: white;
      cursor: pointer;
      font-weight: 600;
    }
  `]
})
export class ListaUsuariosComponent implements OnInit {
  
  usuarios = [
    { id: 1, nombre: 'Admin', apellido: 'Sistema', email: 'admin@innoad.com', rol: 'ADMIN', activo: true },
    { id: 2, nombre: 'María', apellido: 'García', email: 'maria@innoad.com', rol: 'MANAGER', activo: true },
    { id: 3, nombre: 'Carlos', apellido: 'López', email: 'carlos@innoad.com', rol: 'USER', activo: true },
    { id: 4, nombre: 'Admin', apellido: 'Sistema', email: 'admin@innoad.com', rol: 'ADMIN', activo: true },
    { id: 5, nombre: 'Admin', apellido: 'Sistema', email: 'admin@innoad.com', rol: 'ADMIN', activo: true },
    { id: 6, nombre: 'Admin', apellido: 'Sistema', email: 'admin@innoad.com', rol: 'ADMIN', activo: true },
    { id: 7, nombre: 'Admin', apellido: 'Sistema', email: 'admin@innoad.com', rol: 'ADMIN', activo: true },
    { id: 8, nombre: 'Admin', apellido: 'Sistema', email: 'admin@innoad.com', rol: 'ADMIN', activo: true },
    { id: 9, nombre: 'Admin', apellido: 'Sistema', email: 'admin@innoad.com', rol: 'ADMIN', activo: true }
  ];

  constructor() {}

  ngOnInit(): void {}
  
  goBack() {
    window.history.back();
  }
}
