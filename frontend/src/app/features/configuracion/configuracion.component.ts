import { Component, OnInit } from '@angular/core';


// Interfaz para la configuración de usuario
interface UserSettings {
  name: string;
  email: string;
  role: string;
  language: string;
  timezone: string;
}

// Interfaz para notificaciones
interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  weeklyReports: boolean;
  campaignAlerts: boolean;
  systemUpdates: boolean;
}

// Interfaz para preferencias de la aplicación
interface AppPreferences {
  theme: 'light' | 'dark' | 'auto';
  sidebarCollapsed: boolean;
  showTutorials: boolean;
  autoSave: boolean;
  compactMode: boolean;
}

// Interfaz para configuración de seguridad
interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: number;
  loginAlerts: boolean;
  ipWhitelist: string[];
}

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.component.html',
  styleUrls: ['./configuracion.component.scss']
})
export class ConfiguracionComponent implements OnInit {
  
  // Pestaña activa
  activeTab: 'profile' | 'notifications' | 'preferences' | 'security' | 'api' = 'profile';

  // Configuración del usuario
  userSettings: UserSettings = {
    name: 'Elena Ramírez',
    email: 'elena.ramirez@innoad.com',
    role: 'Administrador',
    language: 'es',
    timezone: 'America/Bogota'
  };

  // Configuración de notificaciones
  notificationSettings: NotificationSettings = {
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    weeklyReports: true,
    campaignAlerts: true,
    systemUpdates: false
  };

  // Preferencias de la aplicación
  appPreferences: AppPreferences = {
    theme: 'light',
    sidebarCollapsed: false,
    showTutorials: true,
    autoSave: true,
    compactMode: false
  };

  // Configuración de seguridad
  securitySettings: SecuritySettings = {
    twoFactorAuth: false,
    sessionTimeout: 30,
    loginAlerts: true,
    ipWhitelist: []
  };

  // API Key (simulada)
  apiKey: string = 'sk_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
  showApiKey: boolean = false;

  // Estados de guardado
  isSaving: boolean = false;
  saveSuccess: boolean = false;
  saveError: boolean = false;

  // Opciones para selects
  languages = [
    { value: 'es', label: 'Español' },
    { value: 'en', label: 'English' },
    { value: 'pt', label: 'Português' },
    { value: 'fr', label: 'Français' }
  ];

  timezones = [
    { value: 'America/Bogota', label: 'Bogotá (GMT-5)' },
    { value: 'America/New_York', label: 'New York (GMT-5)' },
    { value: 'America/Los_Angeles', label: 'Los Angeles (GMT-8)' },
    { value: 'Europe/Madrid', label: 'Madrid (GMT+1)' },
    { value: 'America/Mexico_City', label: 'Ciudad de México (GMT-6)' }
  ];

  sessionTimeouts = [
    { value: 15, label: '15 minutos' },
    { value: 30, label: '30 minutos' },
    { value: 60, label: '1 hora' },
    { value: 120, label: '2 horas' },
    { value: 240, label: '4 horas' }
  ];

  constructor() {}

  ngOnInit(): void {
    // Cargar configuraciones guardadas (simulado)
    this.loadSettings();
  }

  // Cambiar pestaña activa
  setActiveTab(tab: 'profile' | 'notifications' | 'preferences' | 'security' | 'api'): void {
    this.activeTab = tab;
  }

  // Cargar configuraciones (simulado)
  loadSettings(): void {
    // En producción, cargarías esto desde un servicio
    console.log('Configuraciones cargadas');
  }

  // Guardar configuraciones
  saveSettings(): void {
    this.isSaving = true;
    this.saveSuccess = false;
    this.saveError = false;

    // Simular guardado
    setTimeout(() => {
      this.isSaving = false;
      this.saveSuccess = true;
      
      console.log('Configuraciones guardadas:', {
        user: this.userSettings,
        notifications: this.notificationSettings,
        preferences: this.appPreferences,
        security: this.securitySettings
      });

      // Ocultar mensaje de éxito después de 3 segundos
      setTimeout(() => {
        this.saveSuccess = false;
      }, 3000);
    }, 1000);
  }

  // Cambiar contraseña
  changePassword(currentPassword: string, newPassword: string, confirmPassword: string): void {
    if (newPassword !== confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    if (newPassword.length < 8) {
      alert('La contraseña debe tener al menos 8 caracteres');
      return;
    }

    console.log('Cambiando contraseña...');
    alert('Contraseña cambiada exitosamente');
  }

  // Generar nueva API Key
  generateApiKey(): void {
    if (confirm('¿Estás seguro de que deseas generar una nueva API Key? La anterior dejará de funcionar.')) {
      // Generar key aleatoria (simulado)
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      let newKey = 'sk_live_';
      for (let i = 0; i < 32; i++) {
        newKey += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      this.apiKey = newKey;
      alert('Nueva API Key generada exitosamente');
    }
  }

  // Copiar API Key al portapapeles
  copyApiKey(): void {
    navigator.clipboard.writeText(this.apiKey).then(() => {
      alert('API Key copiada al portapapeles');
    });
  }

  // Mostrar/ocultar API Key
  toggleApiKeyVisibility(): void {
    this.showApiKey = !this.showApiKey;
  }

  // Activar/desactivar autenticación de dos factores
  toggleTwoFactorAuth(): void {
    if (this.securitySettings.twoFactorAuth) {
      if (confirm('¿Deseas desactivar la autenticación de dos factores?')) {
        this.securitySettings.twoFactorAuth = false;
        alert('Autenticación de dos factores desactivada');
      }
    } else {
      alert('Para activar la autenticación de dos factores, recibirás un código en tu email.');
      // Aquí implementarías el flujo completo
      this.securitySettings.twoFactorAuth = true;
    }
  }

  // Exportar datos
  exportData(): void {
    console.log('Exportando datos del usuario...');
    alert('Recibirás un email con tus datos en formato JSON');
  }

  // Eliminar cuenta
  deleteAccount(): void {
    const confirmation = prompt('Escribe "ELIMINAR" para confirmar la eliminación de tu cuenta:');
    if (confirmation === 'ELIMINAR') {
      console.log('Eliminando cuenta...');
      alert('Tu cuenta ha sido marcada para eliminación. Recibirás un email de confirmación.');
    }
  }
}