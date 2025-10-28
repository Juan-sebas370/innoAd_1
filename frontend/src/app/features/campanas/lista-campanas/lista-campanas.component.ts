import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-lista-campanas',
  template: `
    <div class="campanas-container">
      
      <!-- Header épico -->
      <div class="hero-header">
        <div class="particles"></div>
        <div class="hero-content">
          <h1 class="hero-title">
            <i class="fas fa-rocket"></i>
            <span class="gradient-text">Campañas Publicitarias</span>
          </h1>
          <p class="hero-subtitle">Impulsa tu marca al siguiente nivel</p>
          <div class="hero-stats">
            <div class="hero-stat">
              <span class="stat-number">12</span>
              <span class="stat-label">Campañas Activas</span>
            </div>
            <div class="hero-stat">
              <span class="stat-number">2.4M</span>
              <span class="stat-label">Impresiones</span>
            </div>
            <div class="hero-stat">
              <span class="stat-number">340%</span>
              <span class="stat-label">ROI Promedio</span>
            </div>
          </div>
        </div>
        <button class="btn-back-hero" (click)="goBack()">
          <i class="fas fa-arrow-left"></i>
          Dashboard
        </button>
      </div>

      <!-- Campañas Grid -->
      <div class="campanas-section">
        <div class="section-title">
          <h2>Tus Campañas</h2>
          <button class="btn-nueva-campana">
            <i class="fas fa-plus"></i>
            Nueva Campaña
          </button>
        </div>

        <div class="campanas-grid">
          <div *ngFor="let campana of campanas" class="campana-card" [class]="campana.estado">
            
            <!-- Card Header -->
            <div class="card-header">
              <div class="campana-icon">
                <i class="fas fa-bullhorn"></i>
              </div>
              <div class="status-badge" [class]="campana.estado">
                <i class="fas fa-circle"></i>
                {{campana.estado.toUpperCase()}}
              </div>
            </div>

            <!-- Card Content -->
            <div class="card-content">
              <h3 class="campana-nombre">{{campana.nombre}}</h3>
              <p class="campana-descripcion">{{campana.descripcion}}</p>
              
              <!-- Métricas principales -->
              <div class="metricas-principales">
                <div class="metrica">
                  <div class="metrica-icon">
                    <i class="fas fa-eye"></i>
                  </div>
                  <div class="metrica-info">
                    <span class="metrica-valor">{{formatNumber(campana.impresiones)}}</span>
                    <span class="metrica-label">Impresiones</span>
                  </div>
                </div>
                
                <div class="metrica">
                  <div class="metrica-icon">
                    <i class="fas fa-mouse-pointer"></i>
                  </div>
                  <div class="metrica-info">
                    <span class="metrica-valor">{{formatNumber(campana.clics)}}</span>
                    <span class="metrica-label">Clics</span>
                  </div>
                </div>
                
                <div class="metrica">
                  <div class="metrica-icon">
                    <i class="fas fa-target"></i>
                  </div>
                  <div class="metrica-info">
                    <span class="metrica-valor">{{getConversionRate(campana)}}%</span>
                    <span class="metrica-label">Conversión</span>
                  </div>
                </div>
              </div>

              <!-- Presupuesto -->
              <div class="presupuesto-section">
                <div class="presupuesto-header">
                  <span class="presupuesto-label">Presupuesto</span>
                  <span class="presupuesto-porcentaje">{{getBudgetPercentage(campana)}}%</span>
                </div>
                <div class="presupuesto-bar">
                  <div class="presupuesto-fill" 
                       [style.width.%]="getBudgetPercentage(campana)"
                       [class]="getBudgetClass(campana)"></div>
                </div>
                <div class="presupuesto-valores">
                  <span class="gastado">\${{formatNumber(campana.gastado)}} gastado</span>
                  <span class="total">de \${{formatNumber(campana.presupuesto)}}</span>
                </div>
              </div>

              <!-- Fechas -->
              <div class="fechas-section">
                <div class="fecha-item">
                  <i class="fas fa-calendar-alt"></i>
                  <span>{{campana.fechaInicio}} - {{campana.fechaFin}}</span>
                </div>
                <div class="dias-restantes" [class]="getDiasClass(campana)">
                  <i class="fas fa-clock"></i>
                  <span>{{getDiasRestantes(campana)}} días restantes</span>
                </div>
              </div>
            </div>

            <!-- Card Actions -->
            <div class="card-actions">
              <button class="action-btn primary" title="Ver detalles">
                <i class="fas fa-chart-line"></i>
                Analizar
              </button>
              <button class="action-btn secondary" title="Editar">
                <i class="fas fa-edit"></i>
                Editar
              </button>
              <button class="action-btn danger" *ngIf="campana.estado === 'activa'" title="Pausar">
                <i class="fas fa-pause"></i>
                Pausar
              </button>
              <button class="action-btn success" *ngIf="campana.estado === 'pausada'" title="Reanudar">
                <i class="fas fa-play"></i>
                Reanudar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .campanas-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #000434 0%, #0082B8 50%, #0082B8 100%);
      font-family: 'Rajdhani', sans-serif;
      color: white;
      position: relative;
      overflow-x: hidden;
    }

    /* Hero Header */
    .hero-header {
      position: relative;
      padding: 60px 40px;
      background: linear-gradient(135deg, rgba(255,0,128,0.1) 0%, rgba(0,212,255,0.1) 100%);
      border-bottom: 1px solid rgba(255,255,255,0.1);
      overflow: hidden;
      
      .particles {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="20" cy="20" r="1" fill="%2300d4ff" opacity="0.3"/><circle cx="50" cy="50" r="1.5" fill="%23ff0080" opacity="0.4"/><circle cx="80" cy="30" r="0.8" fill="%2339ff14" opacity="0.3"/></svg>');
        animation: float 10s ease-in-out infinite;
      }
      
      .hero-content {
        position: relative;
        z-index: 2;
        text-align: center;
        
        .hero-title {
          font-size: 2.5rem;
          font-family: 'Orbitron', monospace;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          
          i {
            color: #ff0080;
            animation: pulse 2s infinite;
          }
          
          .gradient-text {
            background: linear-gradient(135deg, #ff0080 0%, #00d4ff 50%, #39ff14 100%);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: textGlow 3s ease-in-out infinite;
          }
        }
        
        .hero-subtitle {
          font-size: 1.3rem;
          color: rgba(255,255,255,0.8);
          margin-bottom: 40px;
        }
        
        .hero-stats {
          font-size: 1rem;
          display: flex;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
          
          .hero-stat {
            text-align: center;
            
            .stat-number {
              display: block;
              font-size: 1.8rem;
              font-weight: 700;
              background: linear-gradient(135deg, #39ff14, #00d4ff);
              -webkit-background-clip: text;
              background-clip: text;
              -webkit-text-fill-color: transparent;
            }
            
            .stat-label {
              color: rgba(255,255,255,0.6);
              font-size: 0.9rem;
            }
          }
        }
      }
      
      .btn-back-hero {
        position: absolute;
        top: 30px;
        left: 30px;
        background: rgba(255,255,255,0.1);
        border: 1px solid rgba(255,255,255,0.2);
        color: white;
        padding: 12px 24px;
        border-radius: 25px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 10px;
        transition: all 0.3s ease;
        backdrop-filter: blur(20px);
        
        &:hover {
          background: rgba(255,255,255,0.2);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0,212,255,0.3);
        }
      }
    }

    /* Campañas Section */
    .campanas-section {
      padding: 40px;
      
      .section-title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 30px;
        
        h2 {
          font-size: 2rem;
          color: #00d4ff;
          margin: 0;
        }
        
        .btn-nueva-campana {
          background: linear-gradient(135deg, #ff0080, #00d4ff);
          border: none;
          color: white;
          padding: 12px 24px;
          border-radius: 25px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          
          &:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 30px rgba(255,0,128,0.4);
          }
        }
      }
    }

    .campanas-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 30px;
    }

    .campana-card {
      background: rgba(255,255,255,0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 20px;
      padding: 30px;
      transition: all 0.4s ease;
      position: relative;
      overflow: hidden;
      
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(135deg, #ff0080, #00d4ff);
        opacity: 0;
        transition: opacity 0.3s ease;
      }
      
      &:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(0,212,255,0.2);
        
        &::before {
          opacity: 1;
        }
      }
      
      &.activa {
        border-color: rgba(57,255,20,0.3);
        
        &:hover {
          box-shadow: 0 20px 40px rgba(57,255,20,0.2);
        }
      }
      
      &.pausada {
        border-color: rgba(255,152,0,0.3);
        opacity: 0.8;
      }
      
      &.finalizada {
        border-color: rgba(255,71,87,0.3);
        opacity: 0.7;
      }
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      
      .campana-icon {
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #ff0080, #00d4ff);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        color: white;
      }
      
      .status-badge {
        padding: 6px 12px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 6px;
        
        &.activa {
          background: rgba(57,255,20,0.2);
          color: #39ff14;
          border: 1px solid rgba(57,255,20,0.3);
        }
        
        &.pausada {
          background: rgba(255,152,0,0.2);
          color: #ff9800;
          border: 1px solid rgba(255,152,0,0.3);
        }
        
        &.finalizada {
          background: rgba(255,71,87,0.2);
          color: #ff4757;
          border: 1px solid rgba(255,71,87,0.3);
        }
        
        i {
          animation: pulse 2s infinite;
        }
      }
    }

    .card-content {
      .campana-nombre {
        font-size: 1.5rem;
        font-weight: 600;
        margin-bottom: 10px;
        color: white;
      }
      
      .campana-descripcion {
        color: rgba(255,255,255,0.7);
        margin-bottom: 25px;
        line-height: 1.5;
      }
    }

    .metricas-principales {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
      margin-bottom: 25px;
      
      .metrica {
        background: rgba(255,255,255,0.05);
        border-radius: 12px;
        padding: 15px;
        display: flex;
        align-items: center;
        gap: 12px;
        transition: all 0.3s ease;
        
        &:hover {
          background: rgba(255,255,255,0.1);
          transform: scale(1.05);
        }
        
        .metrica-icon {
          width: 35px;
          height: 35px;
          background: linear-gradient(135deg, #00d4ff, #39ff14);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 0.9rem;
        }
        
        .metrica-info {
          .metrica-valor {
            display: block;
            font-size: 1.2rem;
            font-weight: 700;
            color: #00d4ff;
          }
          
          .metrica-label {
            font-size: 0.8rem;
            color: rgba(255,255,255,0.6);
          }
        }
      }
    }

    .presupuesto-section {
      margin-bottom: 20px;
      
      .presupuesto-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
        
        .presupuesto-label {
          font-weight: 500;
          color: rgba(255,255,255,0.8);
        }
        
        .presupuesto-porcentaje {
          font-weight: 600;
          color: #39ff14;
        }
      }
      
      .presupuesto-bar {
        width: 100%;
        height: 8px;
        background: rgba(255,255,255,0.1);
        border-radius: 4px;
        overflow: hidden;
        margin-bottom: 8px;
        
        .presupuesto-fill {
          height: 100%;
          transition: width 0.8s ease;
          
          &.low {
            background: linear-gradient(135deg, #39ff14, #00d4ff);
          }
          
          &.medium {
            background: linear-gradient(135deg, #ff9800, #ffeb3b);
          }
          
          &.high {
            background: linear-gradient(135deg, #ff4757, #ff0080);
          }
        }
      }
      
      .presupuesto-valores {
        display: flex;
        justify-content: space-between;
        font-size: 0.85rem;
        
        .gastado {
          color: #ff9800;
          font-weight: 500;
        }
        
        .total {
          color: rgba(255,255,255,0.6);
        }
      }
    }

    .fechas-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 25px;
      
      .fecha-item {
        display: flex;
        align-items: center;
        gap: 8px;
        color: rgba(255,255,255,0.7);
        font-size: 0.9rem;
        
        i {
          color: #00d4ff;
        }
      }
      
      .dias-restantes {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 0.85rem;
        font-weight: 500;
        
        &.urgent {
          color: #ff4757;
        }
        
        &.warning {
          color: #ff9800;
        }
        
        &.safe {
          color: #39ff14;
        }
      }
    }

    .card-actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      
      .action-btn {
        padding: 8px 16px;
        border: none;
        border-radius: 8px;
        font-size: 0.85rem;
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
        transition: all 0.3s ease;
        flex: 1;
        justify-content: center;
        
        &.primary {
          background: rgba(0,212,255,0.2);
          color: #00d4ff;
          border: 1px solid rgba(0,212,255,0.3);
          
          &:hover {
            background: rgba(0,212,255,0.3);
            transform: translateY(-2px);
          }
        }
        
        &.secondary {
          background: rgba(57,255,20,0.2);
          color: #39ff14;
          border: 1px solid rgba(57,255,20,0.3);
          
          &:hover {
            background: rgba(57,255,20,0.3);
            transform: translateY(-2px);
          }
        }
        
        &.danger {
          background: rgba(255,71,87,0.2);
          color: #ff4757;
          border: 1px solid rgba(255,71,87,0.3);
          
          &:hover {
            background: rgba(255,71,87,0.3);
            transform: translateY(-2px);
          }
        }
        
        &.success {
          background: rgba(57,255,20,0.2);
          color: #39ff14;
          border: 1px solid rgba(57,255,20,0.3);
          
          &:hover {
            background: rgba(57,255,20,0.3);
            transform: translateY(-2px);
          }
        }
      }
    }

    /* Animaciones */
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }

    @keyframes textGlow {
      0%, 100% { 
        text-shadow: 0 0 10px rgba(0,212,255,0.3), 0 0 20px rgba(255,0,128,0.2); 
      }
      50% { 
        text-shadow: 0 0 20px rgba(255,0,128,0.4), 0 0 30px rgba(0,212,255,0.3); 
      }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .hero-header {
        padding: 40px 20px;
        
        .hero-title {
          font-size: 2.5rem;
          flex-direction: column;
          gap: 10px;
        }
        
        .hero-stats {
          gap: 20px;
        }
      }
      
      .campanas-section {
        padding: 20px;
      }
      
      .campanas-grid {
        grid-template-columns: 1fr;
      }
      
      .metricas-principales {
        grid-template-columns: 1fr;
      }
      
      .card-actions {
        flex-direction: column;
        
        .action-btn {
          flex: none;
        }
      }
    }
  `]
})
export class ListaCampanasComponent implements OnInit {
  
  campanas = [
    {
      id: 1,
      nombre: 'Campaña Navideña 2025',
      descripcion: 'Promoción especial para temporada navideña con descuentos exclusivos y ofertas limitadas',
      estado: 'activa',
      impresiones: 154200,
      clics: 8920,
      conversiones: 670,
      presupuesto: 50000,
      gastado: 32000,
      fechaInicio: '2024-12-01',
      fechaFin: '2024-12-31'
    },
    {
      id: 2,
      nombre: 'Lanzamiento Producto X',
      descripcion: 'Campaña para nuevo producto tecnológico revolucionario que cambiará el mercado',
      estado: 'activa',
      impresiones: 283500,
      clics: 14560,
      conversiones: 1240,
      presupuesto: 85000,
      gastado: 61000,
      fechaInicio: '2024-11-15',
      fechaFin: '2024-12-15'
    },
    {
      id: 3,
      nombre: 'Black Friday 2025',
      descripcion: 'Ofertas especiales Black Friday con descuentos del 50% en productos seleccionados',
      estado: 'finalizada',
      impresiones: 456700,
      clics: 28900,
      conversiones: 2340,
      presupuesto: 120000,
      gastado: 118000,
      fechaInicio: '2024-11-25',
      fechaFin: '2024-11-30'
    },
    {
      id: 4,
      nombre: 'Campaña Verano 2025',
      descripcion: 'Preparación para la temporada de verano con productos frescos y modernos',
      estado: 'pausada',
      impresiones: 95000,
      clics: 4200,
      conversiones: 280,
      presupuesto: 35000,
      gastado: 15000,
      fechaInicio: '2025-01-15',
      fechaFin: '2025-03-15'
    }
  ];

  constructor() {}

  ngOnInit(): void {}

  formatNumber(num: number): string {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }

  getConversionRate(campana: any): number {
    if (campana.clics === 0) return 0;
    return Math.round((campana.conversiones / campana.clics) * 100 * 100) / 100;
  }

  getBudgetPercentage(campana: any): number {
    return Math.min((campana.gastado / campana.presupuesto) * 100, 100);
  }

  getBudgetClass(campana: any): string {
    const percentage = this.getBudgetPercentage(campana);
    if (percentage < 50) return 'low';
    if (percentage < 80) return 'medium';
    return 'high';
  }

  getDiasRestantes(campana: any): number {
    const hoy = new Date();
    const fechaFin = new Date(campana.fechaFin);
    const diferencia = fechaFin.getTime() - hoy.getTime();
    return Math.ceil(diferencia / (1000 * 3600 * 24));
  }

  getDiasClass(campana: any): string {
    const dias = this.getDiasRestantes(campana);
    if (dias < 7) return 'urgent';
    if (dias < 30) return 'warning';
    return 'safe';
  }
  
  goBack() {
    window.history.back();
  }
}
