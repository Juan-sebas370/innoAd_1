import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  
  loginData = {
    email: '',
    password: ''
  };

  constructor(private router: Router) {}

  onSubmit() {
    // Validar credenciales
    if (this.loginData.email === 'admin@innoad.com' && this.loginData.password === 'admin123') {
      console.log('Login exitoso');
      this.router.navigate(['/dashboard']);
    } else if (this.loginData.email === 'maria@innoad.com' && this.loginData.password === 'admin123') {
      console.log('Login exitoso - Manager');
      this.router.navigate(['/dashboard']);
    } else if (this.loginData.email === 'carlos@innoad.com' && this.loginData.password === 'admin123') {
      console.log('Login exitoso - User');
      this.router.navigate(['/dashboard']);
    } else {
      alert('Credenciales incorrectas');
    }
  }
}
