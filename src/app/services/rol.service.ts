import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Rol } from '../models/Rol.model';

@Injectable({
  providedIn: 'root'
})
export class RolService {
  constructor(private http: HttpClient) {}


  obtenerRoles(): Observable<Rol[]> {
    return this.http.get<Rol[]>(`${environment.apiUrl}/roles`);
  }

actualizarRol(userId: number, rolid: number): Observable<any> {
  return this.http.put(`${environment.apiUrl}/usuarios/${userId}/rol`, { rolid });
}
}

