import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  rol: string;
  activo: boolean;
  ultimoAcceso?: string;
  fechaCreacion: string;
}

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  // ✅ SEÑALES PARA ESTADO REACTIVO
  private usuarios = signal<Usuario[]>([]);
  private loading = signal(false);
  private error = signal<string | null>(null);

  // ✅ SEÑALES COMPUTADAS
  usuariosActivos = computed(() => 
    this.usuarios().filter(u => u.activo)
  );
  
  usuariosInactivos = computed(() => 
    this.usuarios().filter(u => !u.activo)
  );
  
  totalUsuarios = computed(() => this.usuarios().length);
  
  // Getters públicos para acceso a las señales
  getUsuarios = this.usuarios.asReadonly();
  getLoading = this.loading.asReadonly();
  getError = this.error.asReadonly();
  getTotalUsuarios = this.totalUsuarios;
  getUsuariosActivos = this.usuariosActivos;
  getUsuariosInactivos = this.usuariosInactivos;

  constructor(private http: HttpClient) {
    this.cargarUsuarios();
  }

  // ✅ MÉTODOS CON SEÑALES
  cargarUsuarios(): void {
    this.loading.set(true);
    this.error.set(null);
    
    // Simular llamada API o usar datos mock
    const usuariosMock: Usuario[] = [
      {
        id: 1,
        nombre: 'Admin',
        apellido: 'Sistema',
        email: 'admin@innoad.com',
        rol: 'ADMIN',
        activo: true,
        ultimoAcceso: '2024-09-28 10:30',
        fechaCreacion: '2024-01-15'
      },
      {
        id: 2,
        nombre: 'María',
        apellido: 'García',
        email: 'maria@innoad.com',
        rol: 'MANAGER',
        activo: true,
        ultimoAcceso: '2024-09-28 09:15',
        fechaCreacion: '2024-08-20'
      },
      {
        id: 3,
        nombre: 'Carlos',
        apellido: 'López',
        email: 'carlos@innoad.com',
        rol: 'USER',
        activo: true,
        ultimoAcceso: '2024-09-27 16:45',
        fechaCreacion: '2024-09-01'
      }
    ];

    // Simular delay de red
    setTimeout(() => {
      this.usuarios.set(usuariosMock);
      this.loading.set(false);
    }, 1000);
  }

  // Agregar usuario
  agregarUsuario(usuario: Omit<Usuario, 'id'>): void {
    const usuarios = this.usuarios();
    const nuevoId = Math.max(...usuarios.map(u => u.id)) + 1;
    const nuevoUsuario: Usuario = { ...usuario, id: nuevoId };
    
    this.usuarios.set([...usuarios, nuevoUsuario]);
  }

  // Actualizar usuario
  actualizarUsuario(id: number, datos: Partial<Usuario>): void {
    const usuarios = this.usuarios();
    const usuariosActualizados = usuarios.map(u => 
      u.id === id ? { ...u, ...datos } : u
    );
    this.usuarios.set(usuariosActualizados);
  }

  // Eliminar usuario
  eliminarUsuario(id: number): void {
    const usuarios = this.usuarios();
    const usuariosFiltrados = usuarios.filter(u => u.id !== id);
    this.usuarios.set(usuariosFiltrados);
  }

  // Cambiar estado activo
  cambiarEstadoUsuario(id: number): void {
    const usuarios = this.usuarios();
    const usuariosActualizados = usuarios.map(u => 
      u.id === id ? { ...u, activo: !u.activo } : u
    );
    this.usuarios.set(usuariosActualizados);
  }

  // Buscar usuarios
  buscarUsuarios(termino: string): Usuario[] {
    if (!termino) return this.usuarios();
    
    return this.usuarios().filter(u =>
      u.nombre.toLowerCase().includes(termino.toLowerCase()) ||
      u.apellido.toLowerCase().includes(termino.toLowerCase()) ||
      u.email.toLowerCase().includes(termino.toLowerCase()) ||
      u.rol.toLowerCase().includes(termino.toLowerCase())
    );
  }
}
