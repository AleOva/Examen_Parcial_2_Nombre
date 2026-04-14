import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private URL = 'http://localhost:3000'; 

  constructor(private http: HttpClient) { }

  // Validar credenciales
  login(credentials: any): Observable<any> {
    return this.http.post(`${this.URL}/login`, credentials);
  }

  // Obtener datos del perfil
  getPerfil(userId: string): Observable<any> {
    return this.http.get(`${this.URL}/perfil/${userId}`);
  }

  // Guardar datos del perfil
  guardarPerfil(perfilData: any): Observable<any> {
    return this.http.post(`${this.URL}/perfil`, perfilData);
  }
}