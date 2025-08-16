import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NoticiaService {
  private apiUrl= 'http://tu-backend/api/noticias';

  constructor( private http:HttpClient) { }
  getNoticias() {
    return this.http.get<any[]>(this.apiUrl);
  }

  createNoticia(data: any) {
    return this.http.post(this.apiUrl, data);
  }

  updateNoticia(id: number, data: any) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  deleteNoticia(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }



}
