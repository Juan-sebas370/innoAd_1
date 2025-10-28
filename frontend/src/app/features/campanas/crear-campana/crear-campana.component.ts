import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-crear-campana',
  templateUrl: './crear-campana.component.html',
  styleUrls: ['./crear-campana.component.scss']
})
export class CrearCampanaComponent implements OnInit {

  campana = {
    nombre: '',
    descripcion: '',
    fechaInicio: '',
    fechaFin: '',
    presupuesto: 0,
    plataforma: '',
    objetivo: ''
  };

  ngOnInit(): void {}

  getDuracion(): number {
    if (!this.campana.fechaInicio || !this.campana.fechaFin) return 0;

    const inicio = new Date(this.campana.fechaInicio);
    const fin = new Date(this.campana.fechaFin);
    const diferencia = fin.getTime() - inicio.getTime();

    return Math.ceil(diferencia / (1000 * 3600 * 24));
  }

  guardarBorrador(): void {
    console.log('Guardando borrador:', this.campana);
    alert('Borrador guardado exitosamente');
  }

  crearCampana(): void {
    if (this.validarFormulario()) {
      console.log('Creando campaña:', this.campana);
      alert('Campaña creada exitosamente');
      // Aquí puedes redirigir a la lista
    }
  }

  private validarFormulario(): boolean {
    if (!this.campana.nombre) {
      alert('El nombre es obligatorio');
      return false;
    }
    if (!this.campana.fechaInicio || !this.campana.fechaFin) {
      alert('Las fechas son obligatorias');
      return false;
    }
    if (this.campana.presupuesto <= 0) {
      alert('El presupuesto debe ser mayor a 0');
      return false;
    }
    return true;
  }
}
