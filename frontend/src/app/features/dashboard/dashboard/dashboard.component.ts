import { Component, OnInit } from '@angular/core';
import { ChartType, ChartData } from 'chart.js';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  
  estadisticas = {
  usuarios: { total: 45, nuevos: 8, activos: 42 },
  campanas: { total: 12, activas: 8, finalizadas: 4, efectividad: 67 },
  dispositivos: { total: 15, conectados: 12, desconectados: 3 },
  analytics: { impresiones: 142580, clics: 8945, conversion: 6.3 }
};


    actividadReciente = [
    { usuario: 'Elena Ramirez', accion: "Creó la campaña 'Verano 2024'", fecha: '2024-07-26' },
    { usuario: 'Carlos Mendoza', accion: "Actualizó la pantalla 'Principal'", fecha: '2024-07-25' },
    { usuario: 'Sofía Vargas', accion: "Generó el reporte de 'Q2 2024'", fecha: '2024-07-24' },
    { usuario: 'Diego Herrera', accion: "Añadió la pantalla 'Secundaria'", fecha: '2024-07-23' },
    { usuario: 'Lucía Fernández', accion: "Modificó la campaña 'Invierno 2023'", fecha: '2024-07-22' },
  ];

  barChartData: ChartData<'bar'> = {
    labels: ['Campaña A', 'Campaña B', 'Campaña C', 'Campaña D'],
    datasets: [
      { data: [120, 150, 90, 180], label: 'Impresiones (K)', backgroundColor: '#00d4ff' }
    ]
  };

  lineChartData: ChartData<'line'> = {
    labels: ['Pantalla 1', 'Pantalla 2', 'Pantalla 3', 'Pantalla 4'],
    datasets: [
      {
        data: [400, 500, 380, 420],
        label: 'Impresiones',
        borderColor: '#39ff14',
        backgroundColor: 'rgba(57, 255, 20, 0.2)',
        tension: 0.4, // ✅ Aquí es correcto
        fill: true,
      }
    ]
  };
  barChartType: ChartType = 'bar';
  lineChartType: ChartType = 'line';

  constructor() {}

  ngOnInit(): void {}

  getCurrentDate(): string {
    return new Date().toLocaleDateString('es-CO');
  }
}
