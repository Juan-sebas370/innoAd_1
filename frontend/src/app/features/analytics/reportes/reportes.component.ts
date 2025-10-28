import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-reportes',
  template: `
    <div class="reportes-container">
      <div class="header">
        <h1>Analytics & Reportes</h1>
        <p>Análisis detallado del rendimiento de campañas</p>
        <button class="btn-back" (click)="goBack()">← Volver al Dashboard</button>
      </div>

      <!-- KPIs principales -->
      <div class="kpis-section">
        <div class="kpi-card">
          <div class="kpi-icon">
            <i class="fas fa-eye"></i>
          </div>
          <div class="kpi-content">
            <span class="kpi-value">2.4M</span>
            <span class="kpi-label">Impresiones Totales</span>
            <div class="kpi-change positive">
              <i class="fas fa-arrow-up"></i>
              <span>+12.5% vs mes anterior</span>
            </div>
          </div>
        </div>
        
        <div class="kpi-card">
          <div class="kpi-icon">
            <i class="fas fa-mouse-pointer"></i>
          </div>
          <div class="kpi-content">
            <span class="kpi-value">156K</span>
            <span class="kpi-label">Clics Totales</span>
            <div class="kpi-change positive">
              <i class="fas fa-arrow-up"></i>
              <span>+8.3% vs mes anterior</span>
            </div>
          </div>
        </div>
        
        <div class="kpi-card">
          <div class="kpi-icon">
            <i class="fas fa-target"></i>
          </div>
          <div class="kpi-content">
            <span class="kpi-value">12.8K</span>
            <span class="kpi-label">Conversiones</span>
            <div class="kpi-change positive">
              <i class="fas fa-arrow-up"></i>
              <span>+15.7% vs mes anterior</span>
            </div>
          </div>
        </div>
        
        <div class="kpi-card">
          <div class="kpi-icon">
            <i class="fas fa-dollar-sign"></i>
          </div>
          <div class="kpi-content">
            <span class="kpi-value">340%</span>
            <span class="kpi-label">ROI Promedio</span>
            <div class="kpi-change positive">
              <i class="fas fa-arrow-up"></i>
              <span>+5.2% vs mes anterior</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Tabla de reportes -->
      <div class="reports-table">
        <h3>Reportes Detallados</h3>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Campaña</th>
                <th>Impresiones</th>
                <th>Clics</th>
                <th>CTR</th>
                <th>Conversiones</th>
                <th>ROI</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let reporte of reportesDetallados">
                <td>
                  <div class="campaign-info">
                    <span class="campaign-name">{{reporte.campanya}}</span>
                    <span class="campaign-status" [class]="reporte.estado">{{reporte.estado}}</span>
                  </div>
                </td>
                <td>{{reporte.impresiones | number}}</td>
                <td>{{reporte.clics | number}}</td>
                <td>
                  <span class="metric-value" [class]="getCtrClass(reporte.ctr)">
                    {{reporte.ctr}}%
                  </span>
                </td>
                <td>{{reporte.conversiones | number}}</td>
                <td>
                  <span class="metric-value" [class]="getRoiClass(reporte.roi)">
                    {{reporte.roi}}%
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .reportes-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #000434 0%, #0082B8 50%, #0082B8 100%);
      padding: 20px;
      font-family: 'Rajdhani', sans-serif;
      color: white;
    }

    .header {
      margin-bottom: 30px;
      
      h1 {
        color: #ff9800;
        font-size: 2.5rem;
        margin-bottom: 10px;
        font-family: 'Orbitron', monospace;
      }
      
      p {
        color: rgba(255,255,255,0.7);
        margin-bottom: 20px;
      }
    }

    .btn-back {
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(255,255,255,0.2);
      color: white;
      padding: 10px 20px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 500;
      
      &:hover {
        background: rgba(255,255,255,0.2);
      }
    }

    .kpis-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }

    .kpi-card {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 15px;
      padding: 25px;
      display: flex;
      align-items: center;
      gap: 20px;
      transition: all 0.3s ease;
      
      &:hover {
        transform: translateY(-3px);
        box-shadow: 0 10px 25px rgba(255,152,0,0.2);
      }
      
      .kpi-icon {
        width: 60px;
        height: 60px;
        border-radius: 15px;
        background: linear-gradient(135deg, #ff9800, #ff0080);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.8rem;
        color: white;
      }
      
      .kpi-content {
        flex: 1;
        
        .kpi-value {
          display: block;
          font-size: 2.2rem;
          font-weight: 700;
          color: #39ff14;
          line-height: 1;
        }
        
        .kpi-label {
          color: rgba(255,255,255,0.7);
          font-size: 1rem;
          margin-bottom: 8px;
          display: block;
        }
        
        .kpi-change {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.85rem;
          
          &.positive {
            color: #39ff14;
            
            i { color: #39ff14; }
          }
        }
      }
    }

    .reports-table {
      background: rgba(255,255,255,0.05);
      border-radius: 15px;
      padding: 25px;
      border: 1px solid rgba(255,255,255,0.1);
      
      h3 {
        color: #ff9800;
        margin: 0 0 25px 0;
        font-size: 1.4rem;
      }
      
      .table-wrapper {
        overflow-x: auto;
        
        table {
          width: 100%;
          border-collapse: collapse;
          
          th {
            color: #00d4ff;
            font-weight: 600;
            text-align: left;
            padding: 15px;
            border-bottom: 2px solid rgba(0,212,255,0.3);
          }
          
          tr {
            border-bottom: 1px solid rgba(255,255,255,0.1);
            transition: all 0.3s ease;
            
            &:hover {
              background: rgba(255,255,255,0.05);
            }
            
            td {
              padding: 15px;
              vertical-align: middle;
            }
          }
        }
      }
      
      .campaign-info {
        .campaign-name {
          display: block;
          font-weight: 600;
          color: white;
        }
        
        .campaign-status {
          font-size: 0.8rem;
          padding: 2px 8px;
          border-radius: 10px;
          
          &.activa {
            background: rgba(57,255,20,0.2);
            color: #39ff14;
          }
          
          &.finalizada {
            background: rgba(255,71,87,0.2);
            color: #ff4757;
          }
        }
      }
      
      .metric-value {
        font-weight: 600;
        
        &.good { color: #39ff14; }
        &.warning { color: #ff9800; }
        &.danger { color: #ff4757; }
      }
    }

    @media (max-width: 768px) {
      .kpis-section { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 480px) {
      .kpis-section { grid-template-columns: 1fr; }
    }
  `]
})
export class ReportesComponent implements OnInit {
  
  reportesDetallados = [
    {
      campanya: 'Campaña Navideña 2024',
      estado: 'activa',
      impresiones: 15420,
      clics: 892,
      ctr: 5.8,
      conversiones: 67,
      roi: 340
    },
    {
      campanya: 'Black Friday 2024',
      estado: 'finalizada',
      impresiones: 45670,
      clics: 2890,
      ctr: 6.3,
      conversiones: 234,
      roi: 425
    },
    {
      campanya: 'Lanzamiento Producto X',
      estado: 'activa',
      impresiones: 28350,
      clics: 1456,
      ctr: 5.1,
      conversiones: 124,
      roi: 285
    }
  ];

  constructor() {}

  ngOnInit(): void {}

  getCtrClass(ctr: number): string {
    if (ctr >= 6) return 'good';
    if (ctr >= 4) return 'warning';
    return 'danger';
  }

  getRoiClass(roi: number): string {
    if (roi >= 300) return 'good';
    if (roi >= 200) return 'warning';
    return 'danger';
  }
  
  goBack() {
    window.history.back();
  }
}
