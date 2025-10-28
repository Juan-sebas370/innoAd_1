import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-lista-dispositivos',
  template: `
    <div class="dispositivos-container">
      
      <!-- Header futurista -->
      <div class="tech-header">
        <div class="matrix-bg"></div>
        <div class="header-content">
          <div class="tech-title">
            <i class="fas fa-microchip"></i>
            <h1 class="gradient-text">Control de Dispositivos</h1>
            <div class="subtitle">Red de Pantallas Raspberry Pi</div>
          </div>
          
          <div class="network-status">
            <div class="status-item">
              <div class="status-dot online"></div>
              <span>Red Estable</span>
            </div>
            <div class="status-item">
              <div class="status-dot"></div>
              <span>{{getConnectedDevices()}}/{{getTotalDevices()}} Conectados</span>
            </div>
          </div>
        </div>
        
        <button class="btn-back-tech" (click)="goBack()">
          <i class="fas fa-arrow-left"></i>
          Dashboard
        </button>
      </div>

      <!-- Stats Grid -->
      <div class="stats-grid">
        <div class="stat-card online">
          <div class="stat-icon">
            <i class="fas fa-power-off"></i>
          </div>
          <div class="stat-content">
            <div class="stat-number">{{getConnectedDevices()}}</div>
            <div class="stat-label">Dispositivos Online</div>
            <div class="stat-trend positive">
              <i class="fas fa-arrow-up"></i>
              <span>+2 desde ayer</span>
            </div>
          </div>
        </div>
        
        <div class="stat-card offline">
          <div class="stat-icon">
            <i class="fas fa-exclamation-triangle"></i>
          </div>
          <div class="stat-content">
            <div class="stat-number">{{getOfflineDevices()}}</div>
            <div class="stat-label">Dispositivos Offline</div>
            <div class="stat-trend negative">
              <i class="fas fa-arrow-down"></i>
              <span>-1 desde ayer</span>
            </div>
          </div>
        </div>
        
        <div class="stat-card maintenance">
          <div class="stat-icon">
            <i class="fas fa-tools"></i>
          </div>
          <div class="stat-content">
            <div class="stat-number">{{getMaintenanceDevices()}}</div>
            <div class="stat-label">En Mantenimiento</div>
            <div class="stat-trend neutral">
              <i class="fas fa-minus"></i>
              <span>Sin cambios</span>
            </div>
          </div>
        </div>
        
        <div class="stat-card performance">
          <div class="stat-icon">
            <i class="fas fa-tachometer-alt"></i>
          </div>
          <div class="stat-content">
            <div class="stat-number">94%</div>
            <div class="stat-label">Rendimiento Promedio</div>
            <div class="stat-trend positive">
              <i class="fas fa-arrow-up"></i>
              <span>+3% esta semana</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Dispositivos Grid -->
      <div class="dispositivos-section">
        <div class="section-header">
          <h2>Dispositivos Activos</h2>
          <div class="view-controls">
            <button class="view-btn active">
              <i class="fas fa-th"></i>
              Grid
            </button>
            <button class="view-btn">
              <i class="fas fa-list"></i>
              Lista
            </button>
          </div>
        </div>

        <div class="dispositivos-grid">
          <div *ngFor="let dispositivo of dispositivos" class="dispositivo-card" [class]="dispositivo.estado">
            
            <!-- Device Header -->
            <div class="device-header">
              <div class="device-icon" [class]="dispositivo.estado">
                <i class="fas fa-tv"></i>
              </div>
              <div class="device-status" [class]="dispositivo.estado">
                <div class="status-indicator"></div>
                <span>{{dispositivo.estado.toUpperCase()}}</span>
              </div>
            </div>

            <!-- Device Info -->
            <div class="device-info">
              <h3 class="device-name">{{dispositivo.nombre}}</h3>
              <div class="device-location">
                <i class="fas fa-map-marker-alt"></i>
                <span>{{dispositivo.ubicacion}}</span>
              </div>
              
              <div class="device-specs">
                <div class="spec-item">
                  <span class="spec-label">IP:</span>
                  <span class="spec-value">{{dispositivo.ip}}</span>
                </div>
                <div class="spec-item">
                  <span class="spec-label">Resolución:</span>
                  <span class="spec-value">{{dispositivo.resolucion}}</span>
                </div>
                <div class="spec-item">
                  <span class="spec-label">Uptime:</span>
                  <span class="spec-value">{{dispositivo.uptime}}</span>
                </div>
              </div>
            </div>

            <!-- Performance Metrics -->
            <div class="performance-metrics" *ngIf="dispositivo.estado === 'conectado'">
              
              <div class="metric-item">
                <div class="metric-header">
                  <span class="metric-label">CPU</span>
                  <span class="metric-value">{{dispositivo.cpu}}%</span>
                </div>
                <div class="metric-bar">
                  <div class="metric-fill cpu" [style.width.%]="dispositivo.cpu" [class]="getCpuClass(dispositivo.cpu)"></div>
                </div>
              </div>

              <div class="metric-item">
                <div class="metric-header">
                  <span class="metric-label">RAM</span>
                  <span class="metric-value">{{dispositivo.memoria}}%</span>
                </div>
                <div class="metric-bar">
                  <div class="metric-fill ram" [style.width.%]="dispositivo.memoria" [class]="getMemoryClass(dispositivo.memoria)"></div>
                </div>
              </div>

              <div class="metric-item">
                <div class="metric-header">
                  <span class="metric-label">Temp</span>
                  <span class="metric-value">{{dispositivo.temperatura}}°C</span>
                </div>
                <div class="metric-bar">
                  <div class="metric-fill temp" [style.width.%]="getTempPercentage(dispositivo.temperatura)" [class]="getTempClass(dispositivo.temperatura)"></div>
                </div>
              </div>
            </div>

            <!-- Last Activity -->
            <div class="last-activity">
              <i class="fas fa-clock"></i>
              <span>Última actividad: {{dispositivo.ultimaActividad}}</span>
            </div>

            <!-- Device Actions -->
            <div class="device-actions">
              <button class="action-btn primary" *ngIf="dispositivo.estado === 'conectado'" title="Control Remoto">
                <i class="fas fa-desktop"></i>
                Control
              </button>
              <button class="action-btn secondary" *ngIf="dispositivo.estado === 'conectado'" title="Reiniciar">
                <i class="fas fa-redo-alt"></i>
                Reiniciar
              </button>
              <button class="action-btn warning" *ngIf="dispositivo.estado === 'conectado'" title="Mantenimiento">
                <i class="fas fa-tools"></i>
                Maint.
              </button>
              <button class="action-btn success" *ngIf="dispositivo.estado === 'desconectado'" title="Conectar">
                <i class="fas fa-power-off"></i>
                Conectar
              </button>
              <button class="action-btn info" title="Diagnosticar">
                <i class="fas fa-stethoscope"></i>
                Diagnóstico
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dispositivos-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #000434 0%, #0082B8 50%, #0082B8 100%);
      font-family: 'Rajdhani', sans-serif;
      color: white;
      position: relative;
    }

    /* Tech Header */
    .tech-header {
      position: relative;
      padding: 50px 40px;
      background: linear-gradient(135deg, rgba(57,255,20,0.1) 0%, rgba(0,212,255,0.1) 100%);
      border-bottom: 2px solid rgba(57,255,20,0.2);
      overflow: hidden;
      
      .matrix-bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: 
          linear-gradient(90deg, transparent 98%, rgba(57,255,20,0.1) 100%),
          linear-gradient(0deg, transparent 98%, rgba(0,212,255,0.1) 100%);
        background-size: 30px 30px;
        animation: matrixMove 20s linear infinite;
      }
      
      .header-content {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .tech-title {
          display: flex;
          align-items: center;
          gap: 20px;
          
          i {
            font-size: 3rem;
            color: #39ff14;
            animation: chipGlow 2s ease-in-out infinite;
          }
          
          h1 {
            font-size: 3rem;
            font-family: 'Orbitron', monospace;
            margin: 0;
            
            &.gradient-text {
              background: linear-gradient(135deg, #39ff14 0%, #00d4ff 100%);
              -webkit-background-clip: text;
              background-clip: text;
              -webkit-text-fill-color: transparent;
            }
          }
          
          .subtitle {
            color: rgba(255,255,255,0.7);
            font-size: 1.1rem;
          }
        }
        
        .network-status {
          display: flex;
          flex-direction: column;
          gap: 10px;
          
          .status-item {
            display: flex;
            align-items: center;
            gap: 10px;
            
            .status-dot {
              width: 12px;
              height: 12px;
              border-radius: 50%;
              background: rgba(255,255,255,0.3);
              
              &.online {
                background: #39ff14;
                box-shadow: 0 0 10px rgba(57,255,20,0.5);
                animation: statusPulse 2s infinite;
              }
            }
          }
        }
      }
      
      .btn-back-tech {
        position: absolute;
        top: 2px;
        left: 30px;
        background: rgba(57,255,20,0.2);
        border: 1px solid rgba(57,255,20,0.3);
        color: #39ff14;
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
          background: rgba(57,255,20,0.3);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(57,255,20,0.3);
        }
      }
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      padding: 30px 40px;
      
      .stat-card {
        background: rgba(255,255,255,0.05);
        border-radius: 15px;
        padding: 25px;
        display: flex;
        align-items: center;
        gap: 20px;
        transition: all 0.3s ease;
        border: 1px solid rgba(255,255,255,0.1);
        
        &:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.3);
        }
        
        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          
          i { color: white; }
        }
        
        .stat-content {
          flex: 1;
          
          .stat-number {
            font-size: 2.2rem;
            font-weight: 700;
            line-height: 1;
            margin-bottom: 5px;
          }
          
          .stat-label {
            color: rgba(255,255,255,0.7);
            margin-bottom: 8px;
          }
          
          .stat-trend {
            display: flex;
            align-items: center;
            gap: 5px;
            font-size: 0.85rem;
            
            &.positive {
              color: #39ff14;
            }
            
            &.negative {
              color: #ff4757;
            }
            
            &.neutral {
              color: #ff9800;
            }
          }
        }
        
        &.online {
          .stat-icon {
            background: linear-gradient(135deg, #39ff14, #00ff88);
          }
          .stat-number { color: #39ff14; }
        }
        
        &.offline {
          .stat-icon {
            background: linear-gradient(135deg, #ff4757, #ff6b7a);
          }
          .stat-number { color: #ff4757; }
        }
        
        &.maintenance {
          .stat-icon {
            background: linear-gradient(135deg, #ff9800, #ffb74d);
          }
          .stat-number { color: #ff9800; }
        }
        
        &.performance {
          .stat-icon {
            background: linear-gradient(135deg, #00d4ff, #0099cc);
          }
          .stat-number { color: #00d4ff; }
        }
      }
    }

    /* Dispositivos Section */
    .dispositivos-section {
      padding: 0 40px 40px;
      
      .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 30px;
        
        h2 {
          font-size: 2rem;
          color: #39ff14;
          margin: 0;
        }
        
        .view-controls {
          display: flex;
          gap: 5px;
          
          .view-btn {
            padding: 8px 16px;
            background: rgba(255,255,255,0.1);
            border: 1px solid rgba(255,255,255,0.2);
            color: rgba(255,255,255,0.7);
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
            
            &.active {
              background: rgba(57,255,20,0.2);
              color: #39ff14;
              border-color: rgba(57,255,20,0.3);
            }
            
            &:hover {
              background: rgba(255,255,255,0.2);
            }
          }
        }
      }
    }

    .dispositivos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
      gap: 25px;
    }

    .dispositivo-card {
      background: rgba(255,255,255,0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 20px;
      padding: 25px;
      transition: all 0.4s ease;
      position: relative;
      
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        border-radius: 20px 20px 0 0;
        opacity: 0;
        transition: opacity 0.3s ease;
      }
      
      &:hover {
        transform: translateY(-5px);
        
        &::before {
          opacity: 1;
        }
      }
      
      &.conectado {
        border-color: rgba(57,255,20,0.3);
        
        &::before {
          background: linear-gradient(135deg, #39ff14, #00ff88);
        }
        
        &:hover {
          box-shadow: 0 15px 35px rgba(57,255,20,0.2);
        }
      }
      
      &.desconectado {
        border-color: rgba(255,71,87,0.3);
        opacity: 0.8;
        
        &::before {
          background: linear-gradient(135deg, #ff4757, #ff6b7a);
        }
      }
      
      &.mantenimiento {
        border-color: rgba(255,152,0,0.3);
        
        &::before {
          background: linear-gradient(135deg, #ff9800, #ffb74d);
        }
      }
    }

    .device-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      
      .device-icon {
        width: 50px;
        height: 50px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        
        &.conectado {
          background: linear-gradient(135deg, #39ff14, #00ff88);
          color: white;
        }
        
        &.desconectado {
          background: linear-gradient(135deg, #ff4757, #ff6b7a);
          color: white;
        }
        
        &.mantenimiento {
          background: linear-gradient(135deg, #ff9800, #ffb74d);
          color: white;
        }
      }
      
      .device-status {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 12px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
        
        .status-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        
        &.conectado {
          background: rgba(57,255,20,0.2);
          color: #39ff14;
          border: 1px solid rgba(57,255,20,0.3);
          
          .status-indicator {
            background: #39ff14;
            animation: statusPulse 2s infinite;
          }
        }
        
        &.desconectado {
          background: rgba(255,71,87,0.2);
          color: #ff4757;
          border: 1px solid rgba(255,71,87,0.3);
          
          .status-indicator {
            background: #ff4757;
          }
        }
        
        &.mantenimiento {
          background: rgba(255,152,0,0.2);
          color: #ff9800;
          border: 1px solid rgba(255,152,0,0.3);
          
          .status-indicator {
            background: #ff9800;
          }
        }
      }
    }

    .device-info {
      margin-bottom: 20px;
      
      .device-name {
        font-size: 1.3rem;
        font-weight: 600;
        margin-bottom: 10px;
        color: white;
      }
      
      .device-location {
        display: flex;
        align-items: center;
        gap: 8px;
        color: rgba(255,255,255,0.7);
        margin-bottom: 15px;
        
        i {
          color: #00d4ff;
        }
      }
      
      .device-specs {
        background: rgba(255,255,255,0.05);
        border-radius: 8px;
        padding: 15px;
        
        .spec-item {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          
          &:last-child {
            margin-bottom: 0;
          }
          
          .spec-label {
            color: rgba(255,255,255,0.6);
            font-size: 0.9rem;
          }
          
          .spec-value {
            color: #00d4ff;
            font-weight: 500;
          }
        }
      }
    }

    .performance-metrics {
      margin-bottom: 20px;
      
      .metric-item {
        margin-bottom: 15px;
        
        &:last-child {
          margin-bottom: 0;
        }
        
        .metric-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 5px;
          
          .metric-label {
            color: rgba(255,255,255,0.8);
            font-size: 0.9rem;
          }
          
          .metric-value {
            font-weight: 600;
            color: white;
          }
        }
        
        .metric-bar {
          width: 100%;
          height: 6px;
          background: rgba(255,255,255,0.1);
          border-radius: 3px;
          overflow: hidden;
          
          .metric-fill {
            height: 100%;
            border-radius: 3px;
            transition: width 0.5s ease;
            
            &.good {
              background: linear-gradient(135deg, #39ff14, #00d4ff);
            }
            
            &.warning {
              background: linear-gradient(135deg, #ff9800, #ffeb3b);
            }
            
            &.danger {
              background: linear-gradient(135deg, #ff4757, #ff0080);
            }
          }
        }
      }
    }

    .last-activity {
      display: flex;
      align-items: center;
      gap: 8px;
      color: rgba(255,255,255,0.6);
      font-size: 0.85rem;
      margin-bottom: 20px;
      
      i {
        color: #00d4ff;
      }
    }

    .device-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      
      .action-btn {
        padding: 8px 12px;
        border: none;
        border-radius: 6px;
        font-size: 0.8rem;
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 4px;
        transition: all 0.3s ease;
        flex: 1;
        justify-content: center;
        
        &.primary {
          background: rgba(0,212,255,0.2);
          color: #00d4ff;
          border: 1px solid rgba(0,212,255,0.3);
          
          &:hover {
            background: rgba(0,212,255,0.3);
            transform: translateY(-1px);
          }
        }
        
        &.secondary {
          background: rgba(255,152,0,0.2);
          color: #ff9800;
          border: 1px solid rgba(255,152,0,0.3);
          
          &:hover {
            background: rgba(255,152,0,0.3);
            transform: translateY(-1px);
          }
        }
        
        &.warning {
          background: rgba(255,193,7,0.2);
          color: #ffc107;
          border: 1px solid rgba(255,193,7,0.3);
          
          &:hover {
            background: rgba(255,193,7,0.3);
            transform: translateY(-1px);
          }
        }
        
        &.success {
          background: rgba(57,255,20,0.2);
          color: #39ff14;
          border: 1px solid rgba(57,255,20,0.3);
          
          &:hover {
            background: rgba(57,255,20,0.3);
            transform: translateY(-1px);
          }
        }
        
        &.info {
          background: rgba(23,162,184,0.2);
          color: #17a2b8;
          border: 1px solid rgba(23,162,184,0.3);
          
          &:hover {
            background: rgba(23,162,184,0.3);
            transform: translateY(-1px);
          }
        }
      }
    }

    /* Animaciones */
    @keyframes matrixMove {
      0% { background-position: 0 0; }
      100% { background-position: 30px 30px; }
    }

    @keyframes chipGlow {
      0%, 100% { 
        text-shadow: 0 0 10px rgba(57,255,20,0.5); 
      }
      50% { 
        text-shadow: 0 0 20px rgba(57,255,20,0.8), 0 0 30px rgba(57,255,20,0.3); 
      }
    }

    @keyframes statusPulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }

    /* Responsive */
    @media (max-width: 1200px) {
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .tech-header {
        padding: 30px 20px;
        
        .header-content {
          flex-direction: column;
          gap: 20px;
          text-align: center;
          
          .tech-title {
            flex-direction: column;
            gap: 10px;
            
            h1 {
              font-size: 2.5rem;
            }
            
            i {
              font-size: 2.5rem;
            }
          }
        }
      }
      
      .stats-grid {
        grid-template-columns: 1fr;
        padding: 20px;
      }
      
      .dispositivos-section {
        padding: 0 20px 20px;
      }
      
      .dispositivos-grid {
        grid-template-columns: 1fr;
      }
      
      .device-actions {
        flex-direction: column;
        
        .action-btn {
          flex: none;
        }
      }
    }
  `]
})
export class ListaDispositivosComponent implements OnInit {
  
  dispositivos = [
    {
      id: 1,
      nombre: 'Pantalla Centro Comercial A',
      ubicacion: 'Centro Comercial Plaza Mayor - Entrada Principal',
      ip: '192.168.1.101',
      resolucion: '1920x1080',
      estado: 'conectado',
      uptime: '15 días, 8 horas',
      ultimaActividad: 'Hace 2 minutos',
      cpu: 45,
      memoria: 67,
      temperatura: 38
    },
    {
      id: 2,
      nombre: 'Pantalla Sucursal Norte',
      ubicacion: 'Sucursal Norte - Área de Espera',
      ip: '192.168.1.102',
      resolucion: '1366x768',
      estado: 'conectado',
      uptime: '8 días, 12 horas',
      ultimaActividad: 'Hace 5 minutos',
      cpu: 23,
      memoria: 45,
      temperatura: 42
    },
    {
      id: 3,
      nombre: 'Pantalla Aeropuerto',
      ubicacion: 'Aeropuerto Internacional - Terminal 1',
      ip: '192.168.1.103',
      resolucion: '3840x2160',
      estado: 'mantenimiento',
      uptime: '0 días',
      ultimaActividad: 'Hace 2 horas',
      cpu: 0,
      memoria: 0,
      temperatura: 0
    },
    {
      id: 4,
      nombre: 'Pantalla Oficina Central',
      ubicacion: 'Oficina Central - Recepción',
      ip: '192.168.1.104',
      resolucion: '1920x1080',
      estado: 'desconectado',
      uptime: '0 días',
      ultimaActividad: 'Hace 1 día',
      cpu: 0,
      memoria: 0,
      temperatura: 0
    },
    {
      id: 5,
      nombre: 'Pantalla Mall Sur',
      ubicacion: 'Centro Comercial Sur - Food Court',
      ip: '192.168.1.105',
      resolucion: '1920x1080',
      estado: 'conectado',
      uptime: '22 días, 4 horas',
      ultimaActividad: 'Hace 1 minuto',
      cpu: 32,
      memoria: 58,
      temperatura: 35
    },
    {
      id: 6,
      nombre: 'Pantalla Universidad',
      ubicacion: 'Universidad Nacional - Cafetería',
      ip: '192.168.1.106',
      resolucion: '1366x768',
      estado: 'conectado',
      uptime: '5 días, 16 horas',
      ultimaActividad: 'Hace 3 minutos',
      cpu: 28,
      memoria: 42,
      temperatura: 40
    }
  ];

  constructor() {}

  ngOnInit(): void {
    // Simular actualizaciones en tiempo real
    this.simulateRealTimeUpdates();
  }

  getConnectedDevices(): number {
    return this.dispositivos.filter(d => d.estado === 'conectado').length;
  }

  getOfflineDevices(): number {
    return this.dispositivos.filter(d => d.estado === 'desconectado').length;
  }

  getMaintenanceDevices(): number {
    return this.dispositivos.filter(d => d.estado === 'mantenimiento').length;
  }

  getTotalDevices(): number {
    return this.dispositivos.length;
  }

  getCpuClass(cpu: number): string {
    if (cpu < 50) return 'good';
    if (cpu < 80) return 'warning';
    return 'danger';
  }

  getMemoryClass(memoria: number): string {
    if (memoria < 60) return 'good';
    if (memoria < 85) return 'warning';
    return 'danger';
  }

  getTempClass(temp: number): string {
    if (temp < 50) return 'good';
    if (temp < 65) return 'warning';
    return 'danger';
  }

  getTempPercentage(temp: number): number {
    return Math.min((temp / 80) * 100, 100);
  }

  goBack() {
    window.history.back();
  }

  private simulateRealTimeUpdates(): void {
    // Actualizar métricas cada 5 segundos
    setInterval(() => {
      this.dispositivos.forEach(dispositivo => {
        if (dispositivo.estado === 'conectado') {
          // Simular variaciones pequeñas en CPU, memoria y temperatura
          dispositivo.cpu = Math.max(10, Math.min(90, dispositivo.cpu + (Math.random() - 0.5) * 10));
          dispositivo.memoria = Math.max(20, Math.min(95, dispositivo.memoria + (Math.random() - 0.5) * 8));
          dispositivo.temperatura = Math.max(30, Math.min(70, dispositivo.temperatura + (Math.random() - 0.5) * 5));
        }
      });
    }, 5000);
  }
}
