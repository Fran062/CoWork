import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { NotificacionService } from './notificacion.service';

interface UserData {
  nombreUsuario: string;
  contraseña: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private API_BASE_URL = 'http://localhost:8080/api';
  private USER_STORAGE_KEY = 'usuarioLogueado';

  constructor(private http: HttpClient, private router: Router, private notificationService: NotificacionService) { }

  login(userData: UserData): Observable<any> {
    const url = `${this.API_BASE_URL}/usuarios/login`;

    return this.http.post<any>(url, userData)
      .pipe(
        tap(response => {
          localStorage.setItem(this.USER_STORAGE_KEY, JSON.stringify(response));
          this.notificationService.success('¡Inicio de sesión exitoso!');
          this.router.navigate(['/pantallaInicio']);
        }),
        catchError(error => {
          this.notificationService.error('Fallo al iniciar sesión: Acceso denegado o error de conexión.')
          return of(null);
        })
      );
  }

  logout(): void {
    localStorage.removeItem(this.USER_STORAGE_KEY);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.USER_STORAGE_KEY);
  }

  getLoggedInUser(): any {
    const userString = localStorage.getItem(this.USER_STORAGE_KEY);
    return userString ? JSON.parse(userString) : null;
  }
}