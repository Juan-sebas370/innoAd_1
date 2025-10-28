import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-crear-usuario',
  templateUrl: './crear-usuario.component.html',
  styleUrls: ['./crear-usuario.component.scss']
})
export class CrearUsuarioComponent implements OnInit {
  // ...existing code...
  usuario = {
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    contrasena: '',
    rol: 'USER',
    activo: true
  };

  confirmarContrasena: string = ''; 

  ngOnInit(): void {}

  guardarBorrador(): void {
    console.log('Guardando borrador:', this.usuario);
    alert('Borrador de usuario guardado');
  }

  crearUsuario(): void {
    if (this.validarFormulario()) {
      console.log('Creando usuario:', this.usuario);
      alert('Usuario creado exitosamente');
    }
  }

  private validarFormulario(): boolean {
  if (!this.usuario.nombre || !this.usuario.apellido) {
    alert('Nombre y apellido son obligatorios');
    return false;
  }
  if (!this.usuario.email) {
    alert('Email es obligatorio');
    return false;
  }
  if (!this.usuario.contrasena || this.usuario.contrasena.length < 8) {
    alert('La contraseña debe tener mínimo 8 caracteres');
    return false;
  }
  if (this.usuario.contrasena !== this.confirmarContrasena) {
    alert('Las contraseñas no coinciden');
    return false;
  }
  return true;
}}