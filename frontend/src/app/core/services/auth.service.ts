import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  refreshToken?: string;
  usuario: {
    id: number;
    nombre: string;
    apellido: string;
    email: string;
    rol: string;
    activo: boolean;
  };
  expiresIn: number;
}

export interface SystemConfig {
  version: string;
  maintenance: boolean;
  features: string[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = environment.apiUrls.usuarios;
  private readonly TOKEN_KEY = environment.auth.tokenKey;
  private readonly REFRESH_TOKEN_KEY = environment.auth.refreshTokenKey;
  private currentUserSubject = new BehaviorSubject<any>(null);
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private tokenRefreshTimer: any;
  public currentUser$ = this.currentUserSubject.asObservable();
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    this.checkStoredToken();
  }

  login(email: string, password: string, rememberMe = false): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/auth/login`, { email, password, rememberMe })
      .pipe(
        tap(response => {
          if (response.success) {
            this.setSession(response, rememberMe);
            this.currentUserSubject.next(response.usuario);
            this.isAuthenticatedSubject.next(true);
            this.setupTokenRefresh(response.expiresIn);
          }
        }),
        catchError(this.handleError)
      );
  }

  logout(): void {
    const token = this.getToken();
    if (token) {
      this.http.post(`${this.API_URL}/auth/logout`, {}).pipe(catchError(() => throwError('Error logout'))).subscribe();
    }
    this.clearSession();
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    if (this.tokenRefreshTimer) clearTimeout(this.tokenRefreshTimer);
    this.router.navigate(['/auth/login']);
  }

  refreshToken(): Observable<AuthResponse> {
    const refreshToken = localStorage.getItem(this.REFRESH_TOKEN_KEY);
    if (!refreshToken) { this.logout(); return throwError('No refresh token'); }
    return this.http.post<AuthResponse>(`${this.API_URL}/auth/refresh`, { refreshToken })
      .pipe(
        tap(response => {
          if (response.success) {
            this.setSession(response, true);
            this.setupTokenRefresh(response.expiresIn);
          }
        }),
        catchError(err => { this.logout(); return throwError(err); })
      );
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;
    const expiry = localStorage.getItem('token_expiry');
    if (expiry && Date.now() > parseInt(expiry, 10)) { this.logout(); return false; }
    return true;
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY) || sessionStorage.getItem(this.TOKEN_KEY);
  }

  getCurrentUser(): any {
    return this.currentUserSubject.value;
  }

  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user?.rol === role;
  }

  hasAnyRole(roles: string[]): boolean {
    const user = this.getCurrentUser();
    return roles.includes(user?.rol);
  }

  getSystemConfig(): Observable<SystemConfig> {
    return this.http.get<SystemConfig>(`${this.API_URL}/system/config`).pipe(catchError(this.handleError));
  }

  private checkStoredToken(): void {
    const token = this.getToken();
    const user = localStorage.getItem('current_user') || sessionStorage.getItem('current_user');
    if (token && user && this.isAuthenticated()) {
      this.currentUserSubject.next(JSON.parse(user));
      this.isAuthenticatedSubject.next(true);
      const expiry = localStorage.getItem('token_expiry');
      if (expiry) {
        const expiresIn = (parseInt(expiry,10) - Date.now())/1000;
        if (expiresIn>0) this.setupTokenRefresh(expiresIn);
      }
    } else {
      this.clearSession();
    }
  }

  private setSession(resp: AuthResponse, rememberMe: boolean): void {
    const expiryTime = Date.now() + resp.expiresIn*1000;
    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem(this.TOKEN_KEY, resp.token);
    storage.setItem('current_user', JSON.stringify(resp.usuario));
    storage.setItem('token_expiry', expiryTime.toString());
    if (resp.refreshToken) storage.setItem(this.REFRESH_TOKEN_KEY, resp.refreshToken);
  }

  private clearSession(): void {
    [this.TOKEN_KEY, 'current_user', 'token_expiry', this.REFRESH_TOKEN_KEY]
      .forEach(key => { localStorage.removeItem(key); sessionStorage.removeItem(key); });
  }

  private setupTokenRefresh(expiresIn: number): void {
    const refreshMs = (expiresIn - 300) * 1000;
    if (refreshMs>0) this.tokenRefreshTimer = setTimeout(() => this.refreshToken().subscribe(), refreshMs);
  }

  private handleError(error: HttpErrorResponse) {
    let msg = 'Error desconocido';
    if (error.error instanceof ErrorEvent) msg = error.error.message;
    else {
      switch(error.status) {
        case 401: msg='Credenciales inválidas'; break;
        case 403: msg='Acceso denegado'; break;
        case 404: msg='Servicio no encontrado'; break;
        case 500: msg='Error interno del servidor'; break;
        default: msg = error.error?.message||`Error ${error.status}`;
      }
    }
    return throwError(msg);
  }
}
