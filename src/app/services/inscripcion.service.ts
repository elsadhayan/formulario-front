import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InscripcionService {
  private apiUrl = 'http://127.0.0.1:8000/api/inscripcion';

  constructor(private http: HttpClient) { }

  registrarInscripcion(data: any): Observable<any> {
    const token = localStorage.getItem('token'); // recupera el token guardado

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    return this.http.post(this.apiUrl, data, { headers });
  }
  obtenerPendientes(): Observable<any> {
    const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  });

  return this.http.get('http://localhost:8000/api/inscripciones/pendientes', { headers });
}

aceptarInscripcion(id: number): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  });

  return this.http.put(`http://localhost:8000/api/inscripciones/aceptar/${id}`, {}, { headers });
}

rechazarInscripcion(id: number): Observable<any> {
   const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  });

  return this.http.delete(`http://localhost:8000/api/inscripciones/rechazar/${id}`, { headers });
}
}
