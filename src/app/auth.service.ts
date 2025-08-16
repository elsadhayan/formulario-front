import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://127.0.0.1:8000/api';
  private http = inject(HttpClient);
  private router = inject(Router);

  loginYRedireccionar(data: { curp: string; contrasena: string }): void {
  this.login(data).subscribe({
    next: (res) => {
      const role = res.role?.trim().toLowerCase();

      localStorage.setItem('token', res.access_token);
      localStorage.setItem('usuario', JSON.stringify(res));
      localStorage.setItem('usuario_id', res.id);

      switch (role) {
        case 'administrador':
          this.router.navigate(['/admin']);
          break;
        case 'director':
          this.router.navigate(['/director']);
          break;
        case 'maestro':
          this.router.navigate(['/instructor']);
          break;
        case 'usuario':
          this.router.navigate(['/home']);
          break;
        default:
          alert('Rol no reconocido');
      }
    },
    error: (err) => {
      console.error(err);
      alert('Credenciales inválidas');
    }
  });
}



  // Ejemplo de petición GET a Laravel
// Petición GET a Laravel para probar conexión
pingLaravel(): Observable<any> {
  return this.http.get(`${this.baseUrl}/ping`);
}

 register(role: string, curp: string, password: string ) {
  return this.http.post(`${this.baseUrl}/register`, {role, curp, password, });
}


  // Ejemplo de login
  login(data: { curp: string; contrasena: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  // Guardar usuario autenticado
  setUser(user: any): void {
    localStorage.setItem('user', JSON.stringify(user));
  }

  // Obtener usuario autenticado
  getUser(): any | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  // Obtener rol del usuario
  getUserRole(): string | null {
    const user = this.getUser();
    return user?.role || null;
  }
}
